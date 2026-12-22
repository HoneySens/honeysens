import i18n from 'app/common/i18n';
import { CollectionView, View } from 'backbone.marionette';
import TriggeredSensorsItemView from 'app/modules/dashboard/views/TriggeredSensorsItem';
import TriggeredSensorsEmptyTpl from 'app/modules/dashboard/templates/TriggeredSensorsEmpty.tpl';
import TriggeredSensorsListTpl from 'app/modules/dashboard/templates/TriggeredSensorsList.tpl';
import _ from 'underscore';

const TriggeredSensorsEmptyView = View.extend({
    tagName:'tr',
    template: _.template(TriggeredSensorsEmptyTpl),
    templateContext: {...i18n}
});

const TriggeredSensorsList = CollectionView.extend({
    template: _.template(TriggeredSensorsListTpl),
    templateContext: {...i18n},
    className: 'panel panel-primary',
    childViewContainer: 'tbody',
    childView: TriggeredSensorsItemView,
    emptyView: TriggeredSensorsEmptyView,
    onRender: function() {
        this.$el.find('th > span').tooltip();
    }
});

export default TriggeredSensorsList;
