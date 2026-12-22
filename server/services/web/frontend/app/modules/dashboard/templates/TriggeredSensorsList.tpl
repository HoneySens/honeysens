<div class="panel-heading"><%= t("dashboard:triggeredSensorsHeader") %></div>
<div class="panel-body">
    <table class="table table-condensed">
        <thead>
            <tr>
                <th><span class="glyphicon glyphicon-hdd"></span><%= t("sensor") %></th>
                <th><span class="glyphicon glyphicon-align-justify"></span><%= t("division") %></th>
                <th class="dashboardUneditedEvents text-right"><span class="glyphicon glyphicon-stop" data-toggle="tooltip" data-placement="top" title="<%= t("dashboard:triggeredSensorsTooltipUnedited") %>"></span></th>
                <th class="dashboardBusyEvents text-right"><span class="glyphicon glyphicon-stop" data-toggle="tooltip" data-placement="top" title="<%= t("dashboard:triggeredSensorsTooltipBusy") %>"></span></th>
                <th class="dashboardResolvedEvents text-right"><span class="glyphicon glyphicon-stop" data-toggle="tooltip" data-placement="top" title="<%= t("dashboard:triggeredSensorsTooltipResolved") %>"></span></th>
                <th class="dashboardIgnoredEvents text-right"><span class="glyphicon glyphicon-stop" data-toggle="tooltip" data-placement="top" title="<%= t("dashboard:triggeredSensorsTooltipIgnored") %>"></span></th>
                <th class="text-right"><%= t("dashboard:triggeredSensorsTotalEvents") %></th>
            </tr>
        </thead>
        <tbody></tbody>
    </table>
</div>
