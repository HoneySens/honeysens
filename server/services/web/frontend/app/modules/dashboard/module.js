import i18n from 'app/common/i18n';
import { radio } from 'app/radio';
import HoneySens from 'app/app';
import createRoutingModule from 'app/routing';
import { Stats } from 'app/models';
import LayoutView from 'app/modules/dashboard/views/Layout';
import Dashboardview from 'app/modules/dashboard/views/Dashboard';

var DashboardModule = createRoutingModule({
    name: 'dashboard',
    startWithParent: false,
    rootView: null,
    menuItems: [
        {title: i18n.t('dashboard:header'), uri: 'dashboard', iconClass: 'glyphicon glyphicon-globe', permission: {domain: 'events', action: 'get'}, priority: 0}
    ],
    start: function() {
        console.log('Starting module: dashboard');
        this.rootView = new LayoutView();
        radio.request('view:content').getRegion('main').show(this.rootView);

        // register command handlers
        var contentRegion = this.rootView.getRegion('content'),
            module = this,
            router = this.router,
            stats = new Stats();

        radio.reply('dashboard:show', function(options) {
            if(!HoneySens.assureAllowed('events', 'get')) return false;
            var division = Number(options?.division),
                divisionValid = division > 0 && Number.isSafeInteger(division),
                year = Number(options?.year),
                yearValid = year >= 1970 && Number.isSafeInteger(year),
                month = Number(options?.month),
                monthValid = month >= 1 && month <= 12;
            stats = new Stats();
            stats.set('division', divisionValid ? division : 0);
            stats.set('year', yearValid ? year : new Date().getFullYear());
            stats.set('month', monthValid ? month : 0);
            contentRegion.show(new Dashboardview({
                model: stats
            }));
            radio.trigger('dashboard:shown');
            return module.generateStateFragment(stats);
        });
        radio.reply('dashboard:timeline:update', function(options) {
            if(options.hasOwnProperty('division')) stats.set('division', options.division);
            if(options.hasOwnProperty('year')) stats.set('year', options.year);
            if(options.hasOwnProperty('month')) stats.set('month', options.month);
            stats.fetch();
            router.navigate(module.generateStateFragment(stats));
        });
    },
    stop: function() {
        console.log('Stopping module: dashboard');
        radio.stopReplying('dashboard:show');
    },
    routesList: {
        '': 'showDashboard',
        'dashboard(/division/:division)(/year/:year)(/month/:month)': 'showDashboard'
    },
    showDashboard: function(division, year, month) {
        var fragment = radio.request('dashboard:show', {
            division: division,
            year: year,
            month: month
        });
        this.router.navigate(fragment);
    },
    generateStateFragment: function(stats) {
        // Generates the current fragment string based on model state
        var fragment = `dashboard`;
        if(stats.get('division') > 0) fragment += `/division/${stats.get('division')}`;
        if(stats.get('year') !== new Date().getFullYear()) fragment += `/year/${stats.get('year')}`;
        if(stats.get('division') > 0 || stats.get('month') > 0) fragment += `/month/${stats.get('month')}`;
        return fragment;
    }
});

export default DashboardModule;