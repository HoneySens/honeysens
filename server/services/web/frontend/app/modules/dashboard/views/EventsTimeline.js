import i18n from 'app/common/i18n';
import { View } from 'backbone.marionette';
import { EventClassification, EventStatus } from 'app/models';
import EventsTimelineTpl from 'app/modules/dashboard/templates/EventsTimeline.tpl';
import Chart from 'chart.js/auto';
import { getRelativePosition } from 'chart.js/helpers';
import _ from 'underscore';

// Calculates the timeline dataset from model data
function getDataset(model) {
    var dataset = [],
        isMonthView = model.get('month'),
        ticks = isMonthView ? (new Date(model.get('year'), model.get('month'), 0)).getDate() : 12,
        tickDict = {
            1: i18n.t('january'), 2: i18n.t('february'), 3: i18n.t('march'), 4: i18n.t('april'), 5: i18n.t('may'),
            6: i18n.t('june'), 7: i18n.t('july'), 8: i18n.t('august'), 9: i18n.t('september'), 10: i18n.t('october'),
            11: i18n.t('november'), 12: i18n.t('december')};

    // Prepare empty dataset with all required labels
    for(var i=1;i<=ticks;i++) {
        dataset.push({
            name: isMonthView ? i : tickDict[i],
            'classification_2': 0,  // connection attempts
            'classification_3': 0,  // honeypots
            'classification_4': 0,  // scans
            'status_0': 0,  // unedited
            'status_1': 0,  // busy
            'status_2': 0,  // resolved
            'status_3': 0,  // ignored
        });
    }

    // Fill in data
    model.get('events_by_classification').forEach(function(e) {
        dataset[e.tick - 1][`classification_${e.classification}`] = e.events;
    });
    model.get('events_by_status').forEach(function(e) {
        dataset[e.tick - 1][`status_${e.status}`] = e.events;
    });
    return dataset;
}

const EventsTimelineView = View.extend({
    template: _.template(EventsTimelineTpl),
    templateContext: {...i18n},
    className: 'panel panel-primary',
    onRender: function() {
        this.listenTo(this.model, 'change', function() {
            if(!this.timeline) return;
            var dataset = getDataset(this.model);
            this.timeline.data.datasets[0].data = _.pluck(dataset, `classification_${EventClassification.LOW_HP}`);
            this.timeline.data.datasets[1].data = _.pluck(dataset, `classification_${EventClassification.PORTSCAN}`);
            this.timeline.data.datasets[2].data = _.pluck(dataset, `classification_${EventClassification.CONN_ATTEMPT}`);
            this.timeline.data.datasets[3].data = _.pluck(dataset, `status_${EventStatus.UNEDITED}`);
            this.timeline.data.datasets[4].data = _.pluck(dataset, `status_${EventStatus.BUSY}`);
            this.timeline.data.datasets[5].data = _.pluck(dataset, `status_${EventStatus.RESOLVED}`);
            this.timeline.data.datasets[6].data = _.pluck(dataset, `status_${EventStatus.IGNORED}`);
            this.timeline.data.labels = _.pluck(dataset, 'name');
            this.timeline.update();
        });
        this.initTimeline();
    },
    initTimeline: function() {
        var view = this,
            $timeline = this.$el.find('#timeline'),
            dataset = getDataset(view.model);
        view.timeline = new Chart($timeline, {
            type: 'bar',
            data: {
                labels: _.pluck(dataset, 'name'),
                datasets: [{
                    label: i18n.t('eventClassificationHoneypot'),
                    data: _.pluck(dataset, `classification_${EventClassification.LOW_HP}`),
                    backgroundColor: '#f2dede',
                    borderColor: '#b74848',
                    stack: 'events_by_classification'
                }, {
                    label: i18n.t('eventClassificationScan'),
                    data: _.pluck(dataset, `classification_${EventClassification.PORTSCAN}`),
                    backgroundColor: '#fcf8e3',
                    borderColor: '#8a760f',
                    stack: 'events_by_classification'
                }, {
                    label: i18n.t('eventClassificationConnectionAttempt'),
                    data: _.pluck(dataset, `classification_${EventClassification.CONN_ATTEMPT}`),
                    backgroundColor: '#eee',
                    borderColor: '#808080',
                    stack: 'events_by_classification'
                }, {
                    label: i18n.t('events:eventStatusUnedited'),
                    data: _.pluck(dataset, `status_${EventStatus.UNEDITED}`),
                    backgroundColor: '#f59393',
                    borderColor: '#ab1010',
                    stack: 'events_by_status'
                }, {
                    label: i18n.t('events:eventStatusBusy'),
                    data: _.pluck(dataset, `status_${EventStatus.BUSY}`),
                    backgroundColor: '#ffcb8c',
                    borderColor: '#ae6000',
                    stack: 'events_by_status'
                }, {
                    label: i18n.t('events:eventStatusResolved'),
                    data: _.pluck(dataset, `status_${EventStatus.RESOLVED}`),
                    backgroundColor: '#b1e7b9',
                    borderColor: '#2c8d3a',
                    stack: 'events_by_status'
                }, {
                    label: i18n.t('events:eventStatusIgnored'),
                    data: _.pluck(dataset, `status_${EventStatus.IGNORED}`),
                    backgroundColor: '#d9edf7',
                    borderColor: '#3a87ad',
                    stack: 'events_by_status'

                }]
            },
            options: {
                onClick: function(e, elements, chart) {
                    var clickedXIndex = chart.scales.x.getValueForPixel(getRelativePosition(e, chart).x),
                        tickHasData = _.max(_.map(_.pluck(chart.data.datasets, 'data'), function (d) {
                            return d[clickedXIndex];
                        })) > 0;
                    // Ignore clicks on empty ticks
                    if (elements.length === 0 && !tickHasData) return;
                    var model = view.model,
                        isMonthView = model.get('month') !== null,
                        isClickOnBar = elements.length > 0,
                        indexToClassification = {0: 3, 1: 4, 2: 2},
                        indexToStatus = {3: 0, 4: 1, 5: 2, 6: 3},
                        bar = elements[0],
                        monthStart = isMonthView ? model.get('month') - 1 : clickedXIndex,
                        monthEnd = isMonthView ? model.get('month') - 1 : monthStart + 1,
                        dayStart = isMonthView ? clickedXIndex + 1 : 1,
                        dayEnd = isMonthView ? dayStart + 1 : 0,
                        year = Number(model.get('year')),
                        division = model.get('division') ? `division/${model.get('division')}/` : '',
                        classification = '',
                        status = '';
                    if(isClickOnBar) {
                        monthStart = isMonthView ? model.get('month') - 1 : bar.index;
                        monthEnd = isMonthView ? model.get('month') - 1 : monthStart + 1;
                        dayStart = isMonthView ? bar.index + 1 : 1;
                        dayEnd = isMonthView ? dayStart + 1 : 0;
                        classification = bar.datasetIndex <= 2 ? `classification/${indexToClassification[bar.datasetIndex]}/` : '';
                        status = bar.datasetIndex > 2 ? `status/${indexToStatus[bar.datasetIndex]}/` : '';
                    }
                    var rangeStart = new Date(year, monthStart, dayStart).getTime() / 1000,
                        rangeEnd = new Date(year, monthEnd, dayEnd).getTime() / 1000;
                    window.location.href = `/#events/live/${classification}${status}${division}from/${rangeStart}/to/${rangeEnd}`;
                },
                onHover: function(e, elements, chart) {
                    // Fast path while hovering over a bar
                    if(elements.length > 0) {
                        $timeline.css('cursor', 'pointer');
                        return;
                    }
                    // Draw a pointer while hovering over a bar's background, show the default cursor for empty columns
                    var hoveredXIndex = chart.scales.x.getValueForPixel(getRelativePosition(e, chart).x),
                        tickHasData = _.max(_.map(_.pluck(chart.data.datasets, 'data'), function(d) {
                        return d[hoveredXIndex];
                    })) > 0;
                    $timeline.css('cursor', tickHasData ? 'pointer' : 'default');
                },
                elements: {
                    bar: {
                        borderWidth: 1
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        stacked: true
                    }
                },
                plugins: {
                    legend: {
                        display: true
                    }
                }
            }
        });
    }
});

export default EventsTimelineView;