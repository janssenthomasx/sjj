/**
 * Module: OpModel
 * Original ID: 248887
 * Exports: OpModel
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.OpModel = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
c = n(75631),
u = i(n(756379)),
d = n(463412);

function p(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.OpModel = function(e) {

    function t() {

        return (0, o.default)(this, t),
        p(this, t)
    }
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "getRoomLists",
        value: function() {

            var e = [];
            return this.app.floorplan.scene.activeLayer.forEachFloor((function(t) {

                return e.push({

                    floor: t,
                    options: {
                    }
            })
    })), e
}
}, {

key: "onExecute",
value: function(e) {

    var t = this.getRoomLists();
    if (0   == =  t.length  &&  ["Model_Operation"].includes(null  ==  e ? void 0 : e.operationType)) this.onFinish("fail", ResourceManager.getString("homegpt_layout_room_empty_rooms"), e);
    else switch (e.params.subType) {

        case d.OperationParamType.Layout:
        0   == =  e.isQuestionTone ? this.layoutRooms(e, t) : this.onFinish("success", e.reply, e);
        break;
        case d.OperationParamType.Place:
        e.params.modelInfos.length > 0 ? this.placeModels(e.params.modelInfos  ||  [], t, e) : this.onFinish("success", e.reply, e);
        break;
        default:
        this.onFinish("success", e.reply, e)
    }
}
}, {

key: "layoutRooms",
value: function(e, n) {

    var i = this,
    o = e.params,
    a = o.roomId.split(", ").map((function(e) {

        return n.find((function(t) {

            return t.floor.id  ==  e.replace(/\s/g, "")
        }))
})).filter((function(e) {

return !!e
}));
0  ==  a.length  &&  (a = o.roomType.split(", ").map((function(e) {

    return n.find((function(t) {

        var n, i;
        return (null   == =  (n = t.floor.roomType)  ||  void 0   == =  n ? void 0 : n.toLowerCase())   == =  (null   == =  (i = e.replace(/\s/g, ""))  ||  void 0   == =  i ? void 0 : i.toLowerCase())
    }))
})).filter((function(e) {

return !!e
})));
var r = this.app.transManager.startSession();
this.app.pluginManager.getPlugin(HSFPConstants.PluginType.ConstraintLayout).constraintLayoutPlugin.handleApplyRooms(a).then((function() {

    r.commit();
    var n = t.getRecommendedOperationTypes(t.getId());
    e.recommendedOperationTypes = n, i.onFinish("success", e.reply, e)
})).catch((function(t) {

r.commit(), i.onFinish("fail", ResourceManager.getString("homegpt_layout_room_error"), e)
}))
}
}, {

key: "placeModels",
value: function(e, n, i) {

    var o = this,
    a = e.map((function(e) {

        var t = {

            limit: 1,
            branch: e.brand,
            currentRoom: {

                roomId: e.roomId
            },
        text: e.type,
        treeId: "f5a8155d-3340-35e4-9f57-68572d392bbd",
        filterShowAuth: "size, recommend",
        order: "desc"
    };
return u.default.searchProducts(t).then((function(t) {

    var i;
    if ((null  ==  t  ||  null   == =  (i = t.data)  ||  void 0   == =  i  ||  null   == =  (i = i.items)  ||  void 0   == =  i ? void 0 : i.length) > 0) {

        var o = n.find((function(t) {

            var n, i;
            return (null   == =  (n = t.floor.roomType)  ||  void 0   == =  n ? void 0 : n.toLowerCase())   == =  (null   == =  (i = e.roomType)  ||  void 0   == =  i ? void 0 : i.toLowerCase())
        }));
    return o  &&  (o.options = {

        seekIds: [t.data.items[0].id],
        notClearExists: !0
    }), o
}
}))
})),
r = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.ConstraintLayout);
Promise.all(a).then((function(e) {

    var n = e.filter((function(e) {

        return !!e
    }));
if (0  !=  n.length) {

    var a = n.length > 0 ? "constraint_layout_input_place_contents" : "constraint_layout_input_apply_rooms";
    r.signal.dispatch({

        action: a,
        payload: n
    });
var s = t.getRecommendedOperationTypes(t.getId());
i.recommendedOperationTypes = s, o.onFinish("success", i.reply, i)
} else o.onFinish("fail", ResourceManager.getString("homegpt_place_furniture_empty"), i)
})).catch((function() {

o.onFinish("fail", i.reply, i)
}))
}
}, {

key: "deleteModels",
value: function() {
}
}, {

key: "ResizeModels",
value: function() {
}
}], [{

key: "getId",
value: function() {

    return c.OperationId.ModelOperation
}
}])
}(c.BaseOperation)
}
