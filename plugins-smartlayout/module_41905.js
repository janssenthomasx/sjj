/**
 * Module: module_41905
 * Original ID: 41905
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.showSelectRoomDialog = void 0;
var i = o(n(416996)),
r = n(500992),
l = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    o = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? o : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(304883));
n(352777);
t.showSelectRoomDialog = function(e, t) {

    var n = HSApp.App.getApp(),
    o = n.pluginManager.getPlugin(HSFPConstants.PluginType.StartUpAction),
    a = HSApp.Util.Url.getQueryStrings().templateId;
    r.Modal.basic({

        key: "community-inspiration-selectRoom",
        title: ResourceManager.getString("please_select_a_room"),
        className: "inspiration-selectRoom2d-dialog",
        content: l.default.createElement(s, {

            inspirationAction: e
        }),
    enableCheckbox: !1,
    disableOkButton: t.disableOkButton,
    okButtonContent: ResourceManager.getString("messageDialog_OK"),
    cancelButtonContent: ResourceManager.getString("messageDialog_CANCEL"),
    onOk: function() {

        null  ==  o  ||  o.completeAction(), t.executeCmd(a)
    },
onClose: function() {

    null  ==  o  ||  o.cancelAction(), n.selectionManager.unselectAll()
},
onCancel: function() {

    null  ==  o  ||  o.cancelAction(), n.selectionManager.unselectAll()
}
})
};
var s = function(e) {

    var t = (0, l.useRef)(),
    n = (0, l.useRef)(HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.LayerEdit).getLayersEditData()),
    o = (0, l.useState)(n.current.activeLayerData.layer.id),
    a = (0, i.default)(o, 2),
    s = a[0],
    c = a[1];
    (0, l.useEffect)((function() {

        return e.inspirationAction.createAux2DView(t.current), setTimeout((function() {

            u()
        }), 350),
    function() {

        e.inspirationAction.destroyAux2DView()
    }
}), []);
var u = function() {

    t.current  &&  e.inspirationAction.resizeAux2DView()
};
return l.default.createElement(l.default.Fragment, null, l.default.createElement("div", {

    className: "inspiration-selectRoom-layers"
}, l.default.createElement(r.Select, {

size: "middle",
bindSelf: !0,
key: "inspiration-selectRoom-layer-select",
defaultValue: s,
validOptions: {

    valid: !0
},
onChange: function(e) {

    ! function(e) {

        var t = n.current.allLayersData.find((function(t) {

            return t.layer.id   == =  e
        }));
    t  &&  (HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.LayerEdit).activateLayer(t.layer), c(e))
}(e)
},
onClose: function() {
}
}, n.current.allLayersData.map((function(e, t) {

return l.default.createElement(r.Option, {

    key: t,
    value: e.layer.id,
    title: e.text
}, e.text)
})))), l.default.createElement("div", {

ref: t,
className: "inspiration-selectRoom2d-div"
}))
}
}
