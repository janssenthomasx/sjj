/**
 * Module: DefaultToolbar
 * Original ID: 313676
 * Exports: DefaultToolbar
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DefaultToolbar = void 0;
var i = o(n(684190)),
r = o(n(999944)),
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
}(n(785146)),
s = n(601130),
c = o(n(294474)),
u = n(55766);
var d = ["toolBar_new",
    "toolBar_fpCollection",
    "toolBar_load",
    "toolBar_save_as",
    "plugin_bomlist_menu",
    "toolBar_share_case",
    "toolBar_export_pic_with_paint",
    "toolBar_export_pic_color"];
t.DefaultToolbar = function() {

    return (0, r.default)((function e(t) {

        (0, i.default)(this, e), s.defaultToolbarHandler.setParams(t)
    }), [{

        key: "getDefaultToolbarItems",
        value: function() {

            return this._preProcess(this._setEzhomeItem())
        }
}, {

key: "_preProcess",
value: function(e) {

    var t = this;
    (0, u.isHXRR)()  &&  this._filterHXRRItems(e);
    var n = function(e) {

        return ResourceManager.getString(e)  ||  e
    };
return (e = e.filter((function(e) {

    return !e.disable
}))).forEach((function(e) {

e.tooltip  &&  (e.tooltip = n(e.tooltip)), e.label  &&  (e.label = n(e.label)), e.popover  &&  "string"  ==  typeof e.popover.text  &&  (e.popover.text = n(e.popover.text)), !1  ! ==   e.visible  &&  (e.visible = !0);
var o = s.defaultToolbarHandler["".concat(e.name, "_Click")];
o  &&  !e.onclick  &&  (e.onclick = o.bind(s.defaultToolbarHandler));
var a = s.defaultToolbarHandler["".concat(e.name, "_Change")];
a  &&  !e.onchange  &&  (e.onchange = a.bind(s.defaultToolbarHandler));
var i = s.defaultToolbarHandler["".concat(e.name, "_OnMouseEnter")];
i  &&  !e.onMouseEnter  &&  (e.onMouseEnter = i.bind(s.defaultToolbarHandler));
var r = s.defaultToolbarHandler["".concat(e.name, "_OnMouseLeave")];
r  &&  !e.onMouseLeave  &&  (e.onMouseLeave = r.bind(s.defaultToolbarHandler)), e.submenu ? (e.type  ||  (e.type = c.default.folder), t._preProcess(e.submenu)) : e.type  ||  (e.type = c.default.button)
})), e
}
}, {

key: "_setEzhomeItem",
value: function() {

    var e = (0, l.default)(),
    t = e.findIndex((function(e) {

        return "toolBar_export"   == =  e.name
    })),
n = e.findIndex((function(e) {

    return "toolBar_file"   == =  e.name
}));
return "ezhome"  ! ==   HSApp.Config.TENANT  ||  (0, u.isHXRR)()  ||  -1   == =  t  ||  (e[t].submenu = l.exportJointMenuItems), "fp"   == =  HSApp.Config.TENANT  &&  -1  ! ==   t  &&  (e[t].submenu = l.exportGlobalConstructionItems), "ea"   == =  HSApp.Config.VERSION  &&  -1  ! ==   n  &&  (e[n].submenu = e[n].submenu.filter((function(e) {

    return !["toolBar_share_case", "toolBar_file_divider2"].includes(e.name)
}))), e
}
}, {

key: "_filterHXRRItems",
value: function(e) {

    for (var t = e.length - 1; t  >=  0; t--) {

        var n;
        - 1  ! ==   d.indexOf(e[t].label) ? e.splice(t, 1) : null  ! ==   (n = e[t].submenu)  &&  void 0  ! ==   n  &&  n.length  &&  this._filterHXRRItems(e[t].submenu)
    }
return e
}
}])
}()
}
