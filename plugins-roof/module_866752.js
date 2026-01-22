/**
 * Module: module_866752
 * Original ID: 866752
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(797560)),
o = a(n(684190)),
i = a(n(999944)),
s = a(n(126007)),
l = a(n(474653)),
u = a(n(690294)),
c = n(479474),
d = a(n(664072)),
p = a(n(193971)),
f = a(n(590631)),
g = n(500992);

function h(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, v() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function v() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (v = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e) {

        var n;
        (0, o.default)(this, t),
        (n = h(this, t, [e])).errorTypeExecute = void 0,
        n.saveHandler = void 0;
        var a = e.saveHandler;
        return a.signalSaveStart.listen(n.signalSaveStart, n),
        a.signalSaveSucceeded.listen(n.signalSaveSucceeded, n),
        a.signalSaveFailed.listen(n.signalSaveFailed, n),
        n.saveHandler = a,
        n.errorTypeExecute = (0, r.default)((0, r.default)((0, r.default)((0, r.default)({
        }, f.default.FAIL_BIZ_RESOURCE_NOT_FOUND, (function() {

        var e = ResourceManager.getString("load_design_error_deleted");
        LiveHint.show(e, void 0, void 0, {

            status: LiveHint.statusEnum.warning,
            canclose: !0
        })
})), f.default.FAIL_BIZ_PERMISSION_DENIED, (function() {

var e = ResourceManager.getString("load_design_notAllow");
LiveHint.show(e, void 0, void 0, {

    status: LiveHint.statusEnum.warning,
    canclose: !0
})
})), f.default.TIMEOUT, (function() {

var e = ResourceManager.getString("save_retry_tips");
LiveHint.show(e, void 0, void 0, {

    status: LiveHint.statusEnum.warning,
    canclose: !0
})
})), f.default.FAIL_BIZ_OVER_DESIGN_SIZE, (function() {

LiveHint.hide(), setTimeout((function() {

    g.Modal.basic({

        title: ResourceManager.getString("save_over_design_size_title"),
        content: ResourceManager.getString("save_over_design_size_content"),
        okButtonContent: ResourceManager.getString("messageDialog_OK"),
        hideCancelButton: !0,
        enableCheckbox: !1,
        onOk: function() {

            var e, t, n;
            g.Modal.close("basic"), null   == =  (e = HSApp.App.getApp())  ||  void 0   == =  e  ||  null   == =  (e = e.pluginManager)  ||  void 0   == =  e  ||  null   == =  (t = e.getPlugin)  ||  void 0   == =  t  ||  null   == =  (t = t.call(e, "hsw.brand.ezhome.feedback.Plugin"))  ||  void 0   == =  t  ||  null   == =  (n = t.showAliXiaomi)  ||  void 0   == =  n  ||  n.call(t)
        }
})
}), 500)
})),
n
}
return (0, u.default)(t, e),
(0, i.default)(t, [{

        key: "signalSaveStart",
        value: function(e) {

            (e.data  ||  {
            }).saveParams.showLiveHint  &&  d.default.showLiveHint(p.default.LOADING)
    }
}, {

key: "signalSaveSucceeded",
value: function(e) {

    (e.data  ||  {
    }).saveParams.showLiveHint  &&  d.default.showLiveHint(p.default.COMPLETE)
}
}, {

key: "signalSaveFailed",
value: function(e) {

    var t = this,
    n = e.data  ||  {
    },
a = n.saveParams,
r = n.saveReturnData;
if (a.showLiveHint) {

    var o = null  ==  r ? void 0 : r.errorType;
    o  &&  this.errorTypeExecute[o] ? this.errorTypeExecute[o]() : d.default.showLiveHint(p.default.WARNING, (function() {

        return t.saveHandler.callSave(a)
    }))
}
}
}])
}(c.SaveProcessPlugin)
}
