/**
 * Module: module_180261
 * Original ID: 180261
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var i = n(375717),
a = [{

        getListenSignal: function(e) {

            var t;
            return null   == =  (t = e.getMain2DView())  ||  void 0   == =  t ? void 0 : t.signalCanvasMoveStart
        },
    listen: function(e) {

        e.data;
        return [{

                actionType: "canvas.move",
                options: {

                    triggerType: i.LogTriggerType.START,
                    notSend: !0
                },
            params: {

                description: "2D画布移动",
                group: "canvas.move",
                groupName: "2D画布移动"
            }
    }]
}
},
{

    getListenSignal: function(e) {

        var t;
        return null   == =  (t = e.getMain2DView())  ||  void 0   == =  t ? void 0 : t.signalCanvasMoveEnd
    },
listen: function(e) {

    e.data;
    return [{

            actionType: "canvas.move",
            options: {

                triggerType: i.LogTriggerType.END
            },
        params: {

            description: "2D画布移动",
            group: "canvas.move",
            groupName: "2D画布移动"
        }
}]
}
}];
t.default = a
}
