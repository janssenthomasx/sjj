/**
 * Module: module_434158
 * Original ID: 434158
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.handleFeedbackQueryDataArr = void 0;
t.handleFeedbackQueryDataArr = [{

        id: "imageBrowser",
        fn: function() {

            var e = HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.renderImageBrowserPlugin.Plugin");
            if (e  &&  e.getIsInImageBrowserEnv()) return {

                selected: void 0
            };
        return
    },
order: 100,
name: "图册环境"
},
{

    id: "model",
    fn: function(e) {

        var t = e.model,
        n = e.selected;
        if (null  !=  t  &&  t.id) return {

            modelObj: {

                text: t.name  ||  "",
                value: t.id
            },
        selected: void 0
    };
if (n  &&  n.metadata) {

    var i = n.metadata,
    o = i.id,
    a = i.name,
    r = "3D"   == =  i.productType ? "model.3d" : "model.2d";
    return {

        modelObj: {

            text: a,
            value: o
        },
    module: r,
    env: r
}
}
return
},
order: 200,
name: "模型"
}]
}
