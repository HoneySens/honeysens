import i18n from 'app/common/i18n';
import { View } from 'backbone.marionette';
import { EventStatus } from 'app/models';
import SummaryTpl from 'app/modules/dashboard/templates/Summary.tpl';
import _ from 'underscore';

const Summary = View.extend({
    template: _.template(SummaryTpl),
    templateContext: {...i18n, EventStatus: EventStatus},
    className: 'panel panel-primary',
    onModelSync: function() {
        this.model.recalculate();
        this.render();
    },
    modelEvents: {
        sync: 'onModelSync'
    }
});

export default Summary;
