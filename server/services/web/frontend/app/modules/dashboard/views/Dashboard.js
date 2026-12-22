import i18n from 'app/common/i18n';
import { Collection } from 'backbone';
import { View, CollectionView } from 'backbone.marionette';
import { radio } from 'app/radio';
import HoneySens from 'app/app';
import EventsTimelineView from 'app/modules/dashboard/views/EventsTimeline';
import SummaryView from 'app/modules/dashboard/views/Summary';
import TriggeredSensorsListView from 'app/modules/dashboard/views/TriggeredSensorsList';
import DashboardTpl from 'app/modules/dashboard/templates/Dashboard.tpl';
import $ from 'jquery';
import _ from 'underscore';

// inline views to render the division selector
var DivisionDropdownItem = View.extend({
    template: _.template('<%- name %>'),
    tagName: 'option',
    onRender: function() {
        this.$el.attr('value', this.model.id);
    }
});

var DivisionDropdownView = CollectionView.extend({
    template: false,
    childView: DivisionDropdownItem,
    events: {
        'change': function() {
            radio.request('dashboard:timeline:update', {
                division: this.$el.val()
            });
        }
    }
});

const Dashboard = View.extend({
    template: _.template(DashboardTpl),
    templateContext: {...i18n},
    className: 'dashboard',
    events: {
        'click button.yearDec': function(e) {
            e.preventDefault();
            radio.request('dashboard:timeline:update', {
                year: parseInt(this.model.get('year')) - 1
            });
        },
        'click button.yearInc': function(e) {
            e.preventDefault();
            radio.request('dashboard:timeline:update', {
                year: parseInt(this.model.get('year')) + 1
            });
        },
        'change select.monthFilter': function(e) {
            radio.request('dashboard:timeline:update', {
                month: $(e.target).val()
            });
        }
    },
    regions: {
        eventsTimeline: 'div.eventsTimeline',
        summary: 'div.summary',
        triggeredSensors: 'div.triggeredSensors'
    },
    initialize: function() {
        var view = this;
        this.triggeredSensorsCollection = new Collection();
        view.model.fetch();
        this.listenTo(radio, 'models:updated', function() {
            // Update dashboard on periodic global model updates
            radio.request('dashboard:timeline:update', {});
        });
        this.listenTo(this.model, 'sync', function() {
            // Update triggered sensors collections on periodic global model updates
            this.triggeredSensorsCollection.reset(this.model.get('triggered_sensors'));

        });
    },
    onRender: function() {
        var divisionDropdownView = new DivisionDropdownView({el: this.$el.find('select.divisionFilter'),
            collection: HoneySens.data.models.divisions
        });
        divisionDropdownView.render();
        this.$el.find('select.divisionFilter option[value="' + this.model.get('division') + '"]').prop('selected', true);
        this.$el.find('select.monthFilter option[value="' + this.model.get('month') + '"]').prop('selected', true);
        this.$el.find('input.yearFilter').val(this.model.get('year'));
        this.getRegion('eventsTimeline').show(new EventsTimelineView({model: this.model}));
        this.getRegion('summary').show(new SummaryView({model: this.model}));
        this.getRegion('triggeredSensors').show(new TriggeredSensorsListView({collection: this.triggeredSensorsCollection}));
        this.listenTo(this.model, 'change', function() {
            this.$el.find('input.yearFilter').val(this.model.get('year'));
        });
    }
});

export default Dashboard;
