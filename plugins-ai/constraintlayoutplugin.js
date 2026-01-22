/**
 * Module: ConstraintLayoutPlugin
 * Original ID: 284121
 * Exports: ConstraintLayoutPlugin
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ConstraintLayoutPlugin = void 0;
var o = a(n(796219)),
i = a(n(751224)),
r = a(n(684190)),
l = a(n(999944)),
s = a(n(126007)),
c = a(n(474653)),
u = a(n(713688)),
p = a(n(690294)),
d = n(518193),
g = n(363520),
f = n(609606),
m = n(750121),
h = n(635589),
y = n(416345),
v = n(815362),
C = n(642024),
_ = n(983468),
S = n(792227),
b = n(90128);

function M(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return P(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? P(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var a = 0,
o = function() {
};
return {

    s: o,
    n: function() {

        return a  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[a++]
    }
},
e: function(e) {

    throw e
},
f: o
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var i,
r = !0,
l = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return r = e.done,
    e
},
e: function(e) {

    l = !0,
    i = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw i
}
}
}
}

function P(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function x(e, t, n) {

    return t = (0, c.default)(t),
    (0, s.default)(e, w() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function w() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (w = function() {

    return !!e
})()
}
var T = t.ConstraintLayoutPlugin = function(e) {

    function t() {

        var e;
        return (0, r.default)(this, t),
        (e = x(this, t, [{

                name: "Constraint Layout plugin",
                description: "Solve the layout problem with search and constraints",
                dependencies: []
            }])).app = void 0,
    e.signalHook = new h.HSCore.Util.SignalHook,
    e.signal = new h.HSCore.Util.Signal,
    e.transManager = void 0,
    e.constraintLayout = void 0,
    e._handler = void 0,
    e.handleConstraintLayoutSignal = function() {

        var t = (0, i.default)(o.default.mark((function t(n) {

            var a, i, r, l;
            return o.default.wrap((function(t) {

                for (;;) switch (t.prev = t.next) {

                    case 0:
                    a = n.data, i = a.action, (r = a.payload).floor instanceof h.HSCore.Model.Floor  &&  (e.constraintLayout.targetFloor = r.floor), l = i, t.next = "constraint_layout_input_apply_rooms"   == =  l ? 1 : "constraint_layout_input_place_contents"   == =  l ? 3 : "constraint_layout_input_search_designs"   == =  l ? 5 : "constraint_layout_input_estimate_room_type"   == =  l ? 7 : 9;
                    break;
                    case 1:
                    return t.next = 2, e.handleApplyRooms(r).then((function() {

                        e.signal.dispatch({

                            action: "constraint_layout_output_on_success",
                            payload: {

                                message: "布局成功"
                            }
                    })
            })).catch((function(t) {

            e.signal.dispatch({

                action: "constraint_layout_output_on_error",
                payload: {

                    message: t.toString()
                }
        })
}));
case 2:
case 4:
case 6:
case 8:
case 9:
return t.abrupt("continue", 10);
case 3:
return t.next = 4, e.handlePlaceContents(r).then((function() {

    e.signal.dispatch({

        action: "constraint_layout_output_on_success",
        payload: {

            message: "布局成功"
        }
})
})).catch((function(t) {

e.signal.dispatch({

    action: "constraint_layout_output_on_error",
    payload: {

        message: t.toString()
    }
})
}));
case 5:
return t.next = 6, e.handleSearchDesigns(r);
case 7:
return t.next = 8, e.handleEstimateRoomType(r);
case 10:
case "end":
return t.stop()
}
}), t)
})));
return function(e) {

    return t.apply(this, arguments)
}
}(),
e.constraintLayout = new m.ConstraintLayout(void 0),
e.signalHook.listen(e.signal, e.handleConstraintLayoutSignal),
e.transManager = d.HSApp.App.getApp().transManager,
e._handler = new _.Handler,
e
}
return (0, p.default)(t, e),
(0, l.default)(t, [{

        key: "typeOfCompletion",
        get: function() {

            return this.constraintLayout.typeOfCompletion
        }
}, {

key: "handleApplyRooms",
value: (H = (0, i.default)(o.default.mark((function e(t) {

    var n, a = this;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return n = t.map((function(e) {

                var t = e.floor,
                n = function() {

                    var e = (0, i.default)(o.default.mark((function e() {

                        var n, r, l, s, c, u, p, g, f, h;
                        return o.default.wrap((function(e) {

                            for (;;) switch (e.prev = e.next) {

                                case 0:
                                return e.prev = 0, n = new m.ConstraintLayout(t), r = {

                                    roomTypes: (0, m.getFloorRoomTypes)(t),
                                    strictMode: !0,
                                    completeLayout: !1,
                                    origin: "fp"   == =  d.HSApp.Config.TENANT ? "global" : "domestic"
                                }, e.next = 1, n.search(t, r);
                            case 1:
                            return e.next = 2, n.apply(0, "full");
                            case 2:
                            return l = e.sent, s = l.targetCOs, c = l.roomEntityObject, u = s.map((function(e) {

                                return e instanceof m.ContentGroupConstraintObject ? e.children.map((function(e) {

                                    return e.targetContent  ||  e.content
                                })) : [e.targetContent  ||  e.content]
                        })).flat(), e.next = 3, y.ContentUtils.replaceContentsOrMaterial(u, n);
                    case 3:
                    return p = e.sent, g = p.seekIdMap, f = p.seekIdMaterialMap, e.next = 4, y.ContentUtils.instantiateFakeContents(u, g);
                    case 4:
                    return h = e.sent, e.next = 5, Promise.all(h.map(function() {

                        var e = (0, i.default)(o.default.mark((function e(t) {

                            var n, a;
                            return o.default.wrap((function(e) {

                                for (;;) switch (e.prev = e.next) {

                                    case 0:
                                    if (!(a = f.get(null   == =  (n = t.content)  ||  void 0   == =  n ? void 0 : n.seekId))) {

                                        e.next = 1;
                                        break
                                    }
                                return e.next = 1, y.ContentUtils.replaceMainMaterial(t.content, a);
                                case 1:
                                case "end":
                                return e.stop()
                            }
                    }), e)
            })));
        return function(t) {

            return e.apply(this, arguments)
        }
}()));
case 5:
return e.next = 6, a.constraintLayout.postProcess(h, s, c);
case 6:
return e.next = 7, a._postProcess(h.map((function(e) {

    return e.content
})), n);
case 7:
return e.abrupt("return", void 0);
case 8:
return e.prev = 8, e.catch(0), e.abrupt("return", t.id);
case 9:
case "end":
return e.stop()
}
}), e, null, [
[0, 8]
])
})));
return function() {

    return e.apply(this, arguments)
}
}();
return n()
})), e.abrupt("return", Promise.all(n));
case 1:
case "end":
return e.stop()
}
}), e)
}))), function(e) {

return H.apply(this, arguments)
})
}, {

key: "_postProcess",
value: (T = (0, i.default)(o.default.mark((function e(t, n) {

    var a, i;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            a = n.targetFloor, i = a.getUniqueParent(), t.forEach((function(e) {

                (n.targetFloor  &&  !e.isContentInRoom(n.targetFloor)  ||  i  &&  e.z + e.ZSize > i.height)  &&  h.HSCore.Util.Content.removeContent(e)
            }));
        case 1:
        case "end":
        return e.stop()
    }
}), e)
}))), function(e, t) {

return T.apply(this, arguments)
})
}, {

key: "handleSearchDesigns",
value: (w = (0, i.default)(o.default.mark((function e(t) {

    var n, a, i, r, l, s, c;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return n = t.k, a = t.area, i = t.bedroomNum, r = t.livingroomNum, l = t.bathroomNum, s = t.excludedRegion, e.next = 1, m.ConstraintLayoutApi.designSearch({

                k: n,
                area: a,
                bedroomNum: i,
                livingroomNum: r,
                bathroomNum: l,
                excludedRegion: s
            });
        case 1:
        return c = e.sent, e.abrupt("return", c.map((function(e) {

            return {

                searchType: e.search_type,
                area: e.area,
                bathroomNum: e.bathroomnum,
                bedroomNum: e.bedroomnum,
                livingroomNum: e.livingroomnum,
                designJsonUrl: e.design_url,
                thumbnailUrl: e.thumbnail_url
            }
    })));
case 2:
case "end":
return e.stop()
}
}), e)
}))), function(e) {

return w.apply(this, arguments)
})
}, {

key: "handleEstimateRoomType",
value: (P = (0, i.default)(o.default.mark((function e(t) {

    var n, a, i, r, l, s, c, u, p, d;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            n = [], a = M(t), e.prev = 1, a.s();
            case 2:
            if ((i = a.n()).done) {

                e.next = 6;
                break
            }
        if (r = i.value.floor, l = (0, C.getContentsInfoInRoom)(r), s = "", l.length  >=  3  &&  (s = (0, C.determineRoomType)(l)), s) {

            e.next = 4;
            break
        }
    return c = new m.RoomExtractor(r, {

        floorPolygonWKT: !0
    }).extractRoom()[0].floorPolygonWKT, e.next = 3, m.ConstraintLayoutApi.estimateRoomType({

    floorOuterWKT: c,
    source: "domestic"
});
case 3:
u = e.sent, (p = u[0].room_id)  &&  (s = (0, m.destructureRoomId)(p).roomType);
case 4:
n.push({

    floor: r,
    estimatedRoomType: s
});
case 5:
e.next = 2;
break;
case 6:
e.next = 8;
break;
case 7:
e.prev = 7, d = e.catch(1), a.e(d);
case 8:
return e.prev = 8, a.f(), e.finish(8);
case 9:
return e.abrupt("return", n);
case 10:
case "end":
return e.stop()
}
}), e, null, [
[1, 7, 8, 9]
])
}))), function(e) {

return P.apply(this, arguments)
})
}, {

key: "handlePlaceContents",
value: (s = (0, i.default)(o.default.mark((function e(t) {

    var n;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return n = t.map((function(e) {

                var t = e.floor,
                n = e.options,
                a = function() {

                    var e = (0, i.default)(o.default.mark((function e() {

                        var a, i, r, l, s;
                        return o.default.wrap((function(e) {

                            for (;;) switch (e.prev = e.next) {

                                case 0:
                                if (a = n.seekIds, n.notClearExists  ||  (i = t.getUniqueParent()) instanceof h.HSCore.Model.Layer  &&  (r = [], i.forEachContent((function(e) {

                                    e.isContentInRoom(t)  &&  r.push(e)
                                })), r.forEach((function(e) {

                                return h.HSCore.Util.Content.removeContent(e)
                            }))), null  !=  a  &&  a.length) {

                            e.next = 1;
                            break
                        }
                    return e.abrupt("return");
                    case 1:
                    return l = new v.Loop(t.worldRawPath2d.outer).getCentroidPoint(), s = a.map((function(e) {

                        return {

                            seekId: e,
                            position: {

                                x: l.x,
                                y: l.y,
                                z: 0
                            }
                    }
            })), e.next = 2, y.ContentUtils.addContentsToFloor(s);
        case 2:
        case "end":
        return e.stop()
    }
}), e)
})));
return function() {

    return e.apply(this, arguments)
}
}();
return a()
})), e.next = 1, Promise.all(n);
case 1:
case "end":
return e.stop()
}
}), e)
}))), function(e) {

return s.apply(this, arguments)
})
}, {

key: "unListenFloorSignals",
value: function() {

    var e, t;
    null   == =  (e = this.signalHook)  ||  void 0   == =  e  ||  e.unlistenAll(), null   == =  (t = this.signalHook)  ||  void 0   == =  t  ||  t.dispose(), this.signalHook = void 0
}
}, {

key: "dispose",
value: function() {

    this.unListenFloorSignals()
}
}, {

key: "onActive",
value: function(e, n) {

    var a, o, i, r, l;
    (a = t, o = "onActive", i = this, r = 3, l = (0, u.default)((0, c.default)(1 & r ? a.prototype : a), o, i), 2 & r  &&  "function"  ==  typeof l ? function(e) {

        return l.apply(i, e)
    } : l)([e, n]), this.app = e.app, this.registerCommands(), this.registerRequests(), this._handler.init(e)
}
}, {

key: "registerCommands",
value: function() {

    this.app.cmdManager.register([
        [HSFPConstants.CommandType.ApplyMoodBoardLayout, b.CmdApplyMoodBoardLayout]
    ])
}
}, {

key: "registerRequests",
value: function() {

    this.app.transManager.register([
        [HSFPConstants.RequestType.ConstraintLayout.ApplyLayout, g.ApplyLayoutRequest],
        [HSFPConstants.RequestType.ConstraintLayout.ApplyMaterialToFacesWithoutMixpaint, f.ApplyMaterialToFacesWithoutMixpaintRequest],
        [HSFPConstants.RequestType.ConstraintLayout.ApplyMoodBoardLayout, S.ApplyMoodBoardLayoutRequest]
    ])
}
}, {

key: "applyTemplateToWholeHouse",
value: (a = (0, i.default)(o.default.mark((function e(t) {

    var n, a, i = arguments;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return n = !(i.length > 1  &&  void 0  ! ==   i[1])  ||  i[1], a = i.length > 2  &&  void 0  ! ==   i[2]  &&  i[2], e.abrupt("return", this._handler.applyTemplateToWholeHouse(t, n, a));
            case 1:
            case "end":
            return e.stop()
        }
}), e, this)
}))), function(e) {

return a.apply(this, arguments)
})
}, {

key: "applyTemplateToSingleRoom",
value: (n = (0, i.default)(o.default.mark((function e(t) {

    var n;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.next = 1, this._handler.applyTemplateToSingleRoom(t);
            case 1:
            return n = e.sent, _.LogUtil.info({

                argInfo: {

                    name: "apply success or not",
                    applySuccess: !!n,
                    targetId: t.targetFloor.id,
                    targetType: t.targetFloor.roomType,
                    targetArea: t.targetFloor.getArea(),
                    templateDesignId: t.designId,
                    templateFloorId: t.floorId
                }
        }), e.abrupt("return", n);
    case 2:
    case "end":
    return e.stop()
}
}), e, this)
}))), function(e) {

return n.apply(this, arguments)
})
}, {

key: "isSupportableRoomType",
value: function(e, t) {

    var n = !(arguments.length > 2  &&  void 0  ! ==   arguments[2])  ||  arguments[2];
    return this._handler.isSupportableRoomType(e, t, n)
}
}, {

key: "getUseConstraintLayoutFlag",
value: function() {

    return this._handler.useConstraintLayoutForInspiration
}
}]);
var n,
a,
s,
P,
w,
T,
H
}(d.HSApp.Plugin.IPlugin);
d.HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.ConstraintLayout, T)
}
