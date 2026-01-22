/**
 * Module: module_112588
 * Original ID: 112588
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var n = {

    MESSAGE: function(e) {

        var t = e.msgNumber,
        n = void 0   == =  t ? 0 : t;
        return {

            iconName: "hs_mian_xinxi",
            title: ResourceManager.getString("plugin_feedback_receive_message_front") + n + ResourceManager.getString("plugin_feedback_receive_message_back")
        }
},
SUBMITTED: function(e) {

    var t = e.description;
    return {

        iconName: "hs_mian_tishi",
        title: ResourceManager.getString("plugin_feedback_problems_submitted"),
        description: t
    }
},
CLOSED: function(e) {

    var t = e.description;
    return {

        iconName: "hs_mian_tishi",
        title: ResourceManager.getString("plugin_feedback_problems_closed"),
        description: t
    }
},
PROCESSING: function(e) {

    var t = e.description;
    return {

        iconName: "hs_mian_tishi",
        title: ResourceManager.getString("plugin_feedback_problems_handling"),
        description: t
    }
},
COMPLETED: function(e) {

    var t = e.description;
    return {

        iconName: "hs_mian_wancheng",
        title: ResourceManager.getString("plugin_feedback_problems_solved"),
        description: t
    }
}
};
t.default = n
}
