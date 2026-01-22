/**
 * Module: TaskTemplate
 * Original ID: 57618
 * Exports: TaskTemplate
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.TaskTemplate = void 0;
var o = n(372714),
a = n(286285),
i = n(100);
t.TaskTemplate = [{

        taskCode: o.TaskCode.panoramarender,
        listen: function() {

            HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.TaskCenter).panoramarenderSignal.listen((function(e) {

                var t;
                "panorama"   == =  (null   == =  (t = e.data)  ||  void 0   == =  t ? void 0 : t.type)  &&  (0, a.uploadTask)(o.TaskCode.panoramarender), (0, i.closeTips)()
            })),
        HSApp.App.getApp().environmentManager.signalEnvironmentActivated.listen((function(e) {

            e.data.newEnvironmentId   == =  HSFPConstants.Environment.Default  &&  e.data.oldEnvironmentId   == =  HSFPConstants.Environment.Render  &&  (0, i.closeTips)()
        }))
}
},
{

    taskCode: o.TaskCode.importfloorplan,
    showHint: function() {

        var e = document.getElementById("catalog_import_flooplan");
        if (e) {

            var t = e.getBoundingClientRect();
            HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.TaskCenter).showHint({

                rec: t
            })
    }
},
listen: function() {

    var e,
    t;
    null   == =  (e = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.TaskCenter).importFloorplanSignal)  ||  void 0   == =  e  ||  e.listen((function() {

        (0, a.uploadTask)(o.TaskCode.importfloorplan), (0, i.closeTips)()
    })),
hsw.plugin.underlayimg.UI.startSignal.listen((function() {

    t  ||  (HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.TaskCenter).nextStep(1), t = !0)
}))
},
nextStep: function() {

    var e,
    t = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : 0;
    (0, i.closeTips)();
    var n = setInterval((function() {

        var t, a = null   == =  (t = document.getElementsByClassName("underlay-image-window-content")[0])  ||  void 0   == =  t  ||  null   == =  (t = t.childNodes[1])  ||  void 0   == =  t ? void 0 : t.getElementsByClassName("option_imageupload")[0].getElementsByTagName("button")[0];
        a  &&  (e = a, clearInterval(n), o())
    }), 200),
o = function() {

    var n = e.getBoundingClientRect();
    HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.TaskCenter).showHint({

        rec: n
    }, t)
};
setTimeout((function() {

    clearInterval(n)
}), 1e4)
}
},
{

    taskCode: o.TaskCode.inspirationlibraryapply,
    showHint: function() {

        var e = Array.from(document.getElementsByClassName("hsc-menu-content-fp")).find((function(e) {

            var t;
            return (null   == =  (t = e.getElementsByClassName("menu-name"))  ||  void 0   == =  t  ||  null   == =  (t = t[0])  ||  void 0   == =  t ? void 0 : t.innerText)   == =  ResourceManager.getString("catalog_styler_room")
        }));
    if (e) {

        var t = e.getBoundingClientRect();
        HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.TaskCenter).showHint({

            rec: t
        })
}
},
listen: function() {

    var e,
    t;
    null   == =  (e = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.TaskCenter).inspirationLibrarySignal)  ||  void 0   == =  e  ||  e.listen((function() {

        (0, a.uploadTask)(o.TaskCode.inspirationlibraryapply), (0, i.closeTips)()
    })),
HSApp.Catalog.BaseApiManager.getInstance().catalogSignalManager.signalCatalogHeaderClick.listen((function(e) {

    t  ||  (e.data.menuData.id   == =  HSApp.Catalog.DataConfig.MenuIdEnum.styler  &&  HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.TaskCenter).nextStep(1), t = !0)
}))
},
nextStep: function() {

    var e,
    t = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : 0;
    (0, i.closeTips)();
    var n = setInterval((function() {

        var t, a = null   == =  (t = document.getElementsByClassName("product-list")[0])  ||  void 0   == =  t  ||  null   == =  (t = t.childNodes[0])  ||  void 0   == =  t  ||  null   == =  (t = t.childNodes[0])  ||  void 0   == =  t ? void 0 : t.childNodes[0];
        a  &&  (e = a, clearInterval(n), o())
    }), 200),
o = function() {

    var n = e.getBoundingClientRect();
    HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.TaskCenter).showHint({

        rec: n
    }, t)
};
setTimeout((function() {

    clearInterval(n)
}), 1e4)
}
}]
}
