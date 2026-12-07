<button type="button" class="editStatus pull-right btn btn-default btn-xs"
    <% if(!_.templateHelpers.isAllowed('events', 'update') || archived) { %>disabled="disabled"<% } %>>
    <span class="glyphicon glyphicon-pencil"></span>
</button>
<% if(status == EventStatus.UNEDITED) { %>
    <span class="text-danger">
        <span class="glyphicon glyphicon-exclamation-sign"></span>
        <%= t("events:eventStatusUnedited") %>
    </span>
<% } else if(status == EventStatus.BUSY) { %>
    <span class="text-warning">
        <span class="glyphicon glyphicon-hourglass"></span>
        <%= t("events:eventStatusBusy") %>
    </span>
<% } else if(status == EventStatus.RESOLVED) { %>
    <span class="text-success">
        <span class="glyphicon glyphicon-ok"></span>
        <%= t("events:eventStatusResolved") %>
    </span>
<% } else if(status == EventStatus.IGNORED) { %>
    <span class="text-info">
        <span class="glyphicon glyphicon-minus"></span>
        <%= t("events:eventStatusIgnored") %>
    </span>
<% } else { %>
    <%= t("events:eventStatusInvalid") %>
<% } %>
<div class="popover">
    <div class="popover-content">
        <strong><%= t("events:eventStatus") %>:</strong>&nbsp;
        <span>
            <% if(status == EventStatus.UNEDITED) { %><%= t("events:eventStatusUnedited") %><% } %>
            <% if(status == EventStatus.BUSY) { %><%= t("events:eventStatusBusy") %><% } %>
            <% if(status == EventStatus.RESOLVED) { %><%= t("events:eventStatusResolved") %><% } %>
            <% if(status == EventStatus.IGNORED) { %><%= t("events:eventStatusIgnored") %><% } %>
        </span>
        <br />
        <strong><%= t("events:eventComment") %>:</strong>&nbsp;<p><%- comment %></p>
    </div>
</div>