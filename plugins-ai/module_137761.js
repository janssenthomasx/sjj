/**
 * Module: module_137761
 * Original ID: 137761
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = a(n(684190)),
    i = a(n(999944)),
    r = a(n(126007)),
    l = a(n(474653)),
    s = a(n(713688)),
    c = a(n(690294)),
    u = a(n(970102)),
    p = n(424414),
    d = a(n(241921)),
    g = a(n(448098));
    n(438612);
    var f = a(n(91658));

    function m(e, t, n) {

        return t = (0, l.default)(t),
        (0, r.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
    }

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}
var y = function(e) {

    function t() {

        var e;
        return (0, o.default)(this, t),
        e = m(this, t, [{

                name: "CommonUI plugin",
                description: "provide CommonUI component for floorplan",
                dependencies: []
            }]),
    window.updateMouseTips = e.updateMouseTips.bind(e),
    e
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e) {

            var n, a, o, i, r;
            (n = t, a = "onActive", o = this, i = 3, r = (0, s.default)((0, l.default)(1 & i ? n.prototype : n), a, o), 2 & i  &&  "function"  ==  typeof r ? function(e) {

                return r.apply(o, e)
            } : r)([e]);
        getXMLResource(g.default, (function(e) {

            $("#editor").append($(e))
        }), "div.mousetooltip")
}
}, {

key: "onDeactive",
value: function() {
}
}, {

key: "updateMouseTips",
value: function(e, t, n) {

    var a = this;
    window.runInUIThread ? runInUIThread((function() {

        a.updateMouseTipsImmediate(e, t, n)
    }), {

    overridable: !0,
    taskId: "updateMouseTips",
    delayLimits: 10
}) : this.updateMouseTipsImmediate(e, t, n)
}
}, {

key: "updateMouseTipsImmediate",
value: function(e, t, n) {

    var a = e ? "block" : "none",
    o = $("div.mousetooltip")[0];
    o.style.display = a, e  &&  (n  &&  n.background ? o.style.background = n.background : o.style.background = "rgba(0, 0, 0, 0.8)", n  &&  n.txtColor ? o.style.color = n.txtColor : o.style.color = "rgba(255, 255, 255, 1)", o.style.left = "".concat(t.x + 10, "px"), o.style.top = "".concat(t.y - 40, "px"), $("div.mousetooltip > span")[0].innerText = e)
}
}, {

key: "createDropdownMenu",
value: function(e) {

    return React.createElement(d.default, {

        ref: e.refname,
        items: e.data,
        title: e.title,
        name: e.name,
        classname: e.classname,
        onchanged: e.onchanged,
        placeholder: e.placeholder
    })
}
}, {

key: "createPopupwindow",
value: function(e) {

    return React.createElement(p.PopupWindow, {

        windowname: e.windowname,
        headername: e.title,
        contents: e.contents,
        oklabel: e.oklabel,
        cancellabel: e.cancellabel,
        maskClosable: e.maskClosable,
        winwidth: e.width,
        winheight: e.height,
        submitcall: e.submitcall,
        cancelcall: e.cancelcall,
        hasHelp: e.hasHelp,
        tooltipHtml: e.tooltipHtml,
        popover: e.popover,
        tooltip: e.tooltip
    })
}
}, {

key: "createDragPopupWindow",
value: function(e) {

    return React.createElement(f.default, {

        ref: e.ref,
        windowname: e.windowname,
        class: e.class,
        headername: e.headername,
        contents: e.contents,
        winwidth: e.winwidth,
        wintop: e.wintop,
        winright: e.winright,
        submitcall: e.submitcall,
        cancelCmd: e.cancelCmd
    })
}
}, {

key: "getUtil",
value: function() {

    return u.default
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.CommonUI, y)
}
