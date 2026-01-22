/**
 * Module: module_913190
 * Original ID: 913190
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(690294));

function c(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e, n) {

        var i;
        return (0, a.default)(this, t),
        i = c(this, t, [e, n]),
        assert(e),
        i.entity = e,
        i.wall = e,
        i.innerSagitta = n,
        void 0   == =  i.innerSagitta  &&  (e.isArcWall() ? i.innerSagitta = 0 : i.innerSagitta = e.length / 3),
        i.description = "转为".concat(HSCore.Util.Wall.isArcWall(e) ? "直墙" : "弧墙"),
        i
    }
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this;
            if (this.entity.isValid()) {

                var t = HSApp.App.getApp().transManager,
                n = HSCore.Util.Wall.isArcWall(this.wall),
                i = function() {

                    var i = [];
                    n  ||  (arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : []).forEach((function(e) {

                        var n = t.createRequest(HSFPConstants.RequestType.DeleteProduct, [e]);
                        i.push(n)
                    }));
                var a = t.createRequest(HSFPConstants.RequestType.ChangeToArcWall, [e.wall, {

                        sagitta: e.innerSagitta
                    }]);
            i.push(a);
            var o = t.createRequest(HSConstants.RequestType.Composite, [i]);
            t.commit(o), e.mgr.complete(e);
            var r = e.context.selectionManager;
            r.unselectAll(), r.select(e.wall)
        };
    if (n) i();
    else {

        var a = [];
        if (this.wall.forEachContent((function(e) {

            e instanceof HSCore.Model.CustomizedBackgroundWall  &&  a.push(e)
        })), a.length) {

        var o = ResourceManager.getString("popup_to_arc_wall_cofirm_content"),
        r = ResourceManager.getString("popup_to_arc_wall_confirm"),
        l = ResourceManager.getString("cancel"),
        s = ResourceManager.getString("popup_to_arc_wall_confirm_title");
        MessageBox.create(o, [r, l], 1, {

            title: s
        }, !1, !1).show((function(t) {

        0   == =  t ? e.mgr.cancel() : 1   == =  t  &&  i(a)
    }))
} else i()
}
this.description = "转为".concat(HSCore.Util.Wall.isArcWall(this.wall) ? "直墙" : "弧墙")
} else this.mgr.cancel()
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "isInteractive",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return this.description
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(HSApp.Cmd.Command)
}
