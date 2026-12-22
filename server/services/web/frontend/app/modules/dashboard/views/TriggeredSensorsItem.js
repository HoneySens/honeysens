import { View } from 'backbone.marionette';
import { EventStatus } from 'app/models';
import TriggeredSensorsItemTpl from 'app/modules/dashboard/templates/TriggeredSensorsItem.tpl';
import _ from 'underscore';

const TriggeredSensorsItem = View.extend({
    template: _.template(TriggeredSensorsItemTpl),
    tagName: 'tr',
    templateContext: {
        EventStatus: EventStatus,
        eventsRangeFragment: function() {
            var isMonthView = this.month > 0,
                monthStart = isMonthView ? this.month - 1 : 0,
                monthEnd = isMonthView ? this.month : 12,
                rangeStart = new Date(this.year, monthStart, 1).getTime() / 1000,
                rangeEnd = new Date(this.year, monthEnd, 0).getTime() / 1000;
            return `from/${rangeStart}/to/${rangeEnd}`;
        }
    }
});

export default TriggeredSensorsItem;
