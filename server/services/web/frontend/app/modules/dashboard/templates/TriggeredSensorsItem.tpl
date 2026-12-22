<td><%- sensor_name %></td>
<td><%- division_name %></td>
<td class="text-right"><a href="/#events/live/sensor/<%- sensor_id %>/status/<%- EventStatus.UNEDITED %>/<%- eventsRangeFragment() %>"><strong><%- events_unedited %></strong></a></td>
<td class="text-right"><a href="/#events/live/sensor/<%- sensor_id %>/status/<%- EventStatus.BUSY %>/<%- eventsRangeFragment() %>"><%- events_busy %></a></td>
<td class="text-right"><a href="/#events/live/sensor/<%- sensor_id %>/status/<%- EventStatus.RESOLVED %>/<%- eventsRangeFragment() %>"><%- events_resolved %></a></td>
<td class="text-right"><a href="/#events/live/sensor/<%- sensor_id %>/status/<%- EventStatus.IGNORED %>/<%- eventsRangeFragment() %>"><%- events_ignored %></a></td>
<td class="text-right"><a href="/#events/live/sensor/<%- sensor_id %>/<%- eventsRangeFragment() %>"><%- events %></a></td>
