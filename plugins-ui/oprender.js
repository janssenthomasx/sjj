/**
 * Module: OpRender
 * Original ID: 233320
 * Exports: OpRender, ID
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.OpRender = void 0;
var o = i(n(796219)),
a = i(n(420799)),
r = i(n(797560)),
s = i(n(684190)),
l = i(n(999944)),
c = i(n(126007)),
u = i(n(474653)),
d = i(n(690294)),
p = i(n(751224)),
h = n(635589),
f = n(75631),
g = n(901869),
m = i(n(196341));

function v(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var i = Object.getOwnPropertySymbols(e);
        t  &&  (i = i.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, i)
}
return n
}

function y(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? v(Object(n), !0).forEach((function(t) {

        (0, r.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : v(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function b(e, t, n) {

    return t = (0, u.default)(t),
    (0, c.default)(e, _() ? Reflect.construct(t, n  ||  [], (0, u.default)(e).constructor) : t.apply(e, n))
}

function _() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (_ = function() {

    return !!e
})()
}
var C = {

    image: {

        quality: "1K",
        ratio: "16:9"
    },
panorama: {

    quality: "2K"
},
aerial: {

    quality: "1K",
    ratio: "16:9"
},
topview: {

    quality: "1K",
    ratio: "16:9"
}
};

function k(e, t) {

    if (-1  ! ==   e.indexOf(".json.gzip")) {

        var n = m.default.gzip(t),
        i = new Blob([n], {

            type: "application/json;
            "
        });
    return NWTK.ajax.put(e, i, {

        dataType: void 0,
        processData: !1,
        contentType: "application/octet-stream",
        headers: {

            "Content-Type": "application/octet-stream"
        }
})
}
return NWTK.ajax.put(e, t, {

    dataType: "text"
})
}
var x = {

    _stop: !1,
    _interval: null,
    start: function() {

        var e = this,
        t = function() {

            var t = (0, p.default)(o.default.mark((function t() {

                var n, i, a, r, s, l, c, u;
                return o.default.wrap((function(t) {

                    for (;;) switch (t.prev = t.next) {

                        case 0:
                        return e._stop = !1, n = HSApp.App.getApp(), i = n.designMetadata.get("designId"), a = void 0, t.prev = 1, t.next = 2, NWTK.mtop.Render.videoSmartGenerateUrl({

                            data: {

                                designId: i
                            }
                    });
                case 2:
                (r = t.sent)  &&  r.data  &&  r.data.result  &&  (a = r.data.result), t.next = 4;
                break;
                case 3:
                t.prev = 3, t.catch(1), console.warn("No intell cams support.");
                case 4:
                if (a) {

                    t.next = 5;
                    break
                }
            return t.abrupt("return", {
            });
        case 5:
        return s = a.houseDataUrl.replace("http://", "https://"), l = s.split("?")[0], c = HSApp.Util.Recommend.getDataForAutoStyler(!0, null, void 0), t.next = 6, k(s, c);
        case 6:
        if (!e._stop) {

            t.next = 7;
            break
        }
    return t.abrupt("return", {
    });
case 7:
return u = a.id, t.next = 8, NWTK.mtop.Render.videSmartGenerateData({

    data: {

        taskId: u,
        designId: i,
        designType: "2",
        houseData: l
    }
});
case 8:
if (t.sent, !e._stop) {

    t.next = 9;
    break
}
return t.abrupt("return", {
});
case 9:
return t.abrupt("return", {

    designId: i,
    taskId: u
});
case 10:
case "end":
return t.stop()
}
}), t, null, [
[1, 3]
])
})));
return function() {

    return t.apply(this, arguments)
}
}();
return new Promise((function(n, i) {

    t().then((function(t) {

        if (!t.designId  ||  !t.taskId) return n(), void e.end();
        var o = +new Date;
        e._interval = window.setInterval((function() {

            NWTK.mtop.Render.videoSmartGetData({

                data: {

                    designId: t.designId,
                    taskId: t.taskId
                }
        }).then((function(t) {

        if (t.data  &&  t.data.result)
        if (0   == =  t.data.result.code) try {

            n(JSON.parse(t.data.result.data)), e.end()
        } catch (t) {

        i(), e.end()
    } else i(), e.end()
})), +new Date - o > 6e4  &&  (i(), e.end())
}), 2e3)
}))
}))
},
end: function() {

    this._stop = !0,
    this._interval  &&  (window.clearInterval(this._interval), this._interval = null)
}
};
t.OpRender = function(e) {

    function t() {

        var e;
        return (0, s.default)(this, t),
        (e = b(this, t)).alterCams = [],
        e.alterIndex = -1,
        e.getRoomByID = function(e) {

            var t = HSApp.App.getApp().floorplan,
            n = null;
            return t.forEachRoom((function(t) {

                t.ID   == =  e  &&  (n = t)
            })),
        n
    },
e.getRoomTypeDisplayName = function(e) {

    return e ? ""  ! ==   e.roomTypeDisplayName  &&  void 0  ! ==   e.roomTypeDisplayName  ||  !ResourceManager ? e.roomTypeDisplayName : ResourceManager.getString("model_roomtype_" + e.roomType)  ||  ResourceManager.getString("model_roomtype_none") : ""
},
e._isSubRenderTypeSupport = function(e) {

    return "fp"  ! ==   HSApp.Config.TENANT  ||  !["8K",
        "TopView8K",
        "Aerial8K",
        "Panorama16K"].includes(e)
},
e
}
return (0, d.default)(t, e),
(0, l.default)(t, [{

        key: "normalTarget",
        value: function(e) {

            var t = new THREE.Vector2(e.target_x - e.x, e.target_y - e.y),
            n = t.length(),
            i = (e.target_z - e.z) / (n  ||  1);
            return t.normalize(), y(y({
            }, e), {
        }, {

        target_x: e.x + t.x,
        target_y: e.y + t.y,
        target_z: e.z + i
    })
}
}, {

key: "sortAutoCamera",
value: function(e, t) {

    var n = [];
    return t.forEach((function(t) {

        n.push((0, r.default)({
        }, t, e[t]))
})), n
}
}, {

key: "formatIntelligenceCamera",
value: function(e, t) {

    var n = this,
    i = [];
    return t.forEach((function(t) {

        var o = Object.keys(t)[0],
        a = t[o].camera_single;
        "pano"   == =  e  &&  (a = t[o].camera_sphere), a.forEach((function(e, t) {

            var a = e.camera,
            r = n.normalTarget({

                x: a.pos[0],
                y: a.pos[1],
                z: a.pos[2],
                target_x: a.target[0],
                target_y: a.target[1],
                target_z: a.target[2],
                horizontal_fov: a.fov,
                clip: a.near > .1
            });
        Object.assign(a, r);
        var s = n.getRoomByID(o);
        s  &&  (e.roomTypeDisplayName = n.getRoomTypeDisplayName(s) + "-" + (t + 1)), i.push(e)
    }))
})), i
}
}, {

key: "_getIntelligenceCameras",
value: function() {

    var e = this,
    t = {

        intelligenceImageCameraList: [],
        intelligencePanoCameraList: [],
        isPrepared: !1
    };
return x.start().then((function(n) {

    if (n  &&  n.layout_wander  &&  n.layout_wander.room_wander) {

        var i = e.sortAutoCamera(n.layout_wander.room_wander, n.room_sort),
        o = e.formatIntelligenceCamera("image", i),
        a = e.formatIntelligenceCamera("pano", i);
        t.intelligenceImageCameraList = o, t.intelligencePanoCameraList = a, t.isPrepared = !0
    }
return t
})).catch((function(e) {

return t
}))
}
}, {

key: "_getIntelligentCamData",
value: function(e) {

    return "fp"   == =  HSApp.Config.TENANT ? this._getIntelligenceCameras() : new Promise((function(t, n) {

        var i = setInterval((function() {

            var n = e.getIntelligentCams();
            n.isPrepared  &&  (clearInterval(i), t(n))
        }), 500)
}))
}
}, {

key: "_submitRender",
value: function(e) {

    var n = this,
    i = this.app.pluginManager.getPlugin("hsw.plugin.render.Plugin");
    setTimeout((function() {

        var o = i.submit();
        if (void 0  ! ==   o) return o.then((function(i) {

            if (void 0   == =  i) {

                var o = t.getRecommendedOperationTypes(t.getId());
                e.recommendedOperationTypes = o, n.onFinish("success", "".concat(e.reply  ||  ResourceManager.getString("homegpt_render_finish"), ", ").concat(ResourceManager.getString("homegpt_render_result_tip")), e)
            } else !0   == =  i  &&  n.onFinish("fail", ResourceManager.getString("homegpt_render_no_grade"), e)
    }));
n.onFinish("fail", ResourceManager.getString("project_render_failed_long"), e)
}), 1e3)
}
}, {

key: "_queryForViewpointSelection",
value: function(e, t) {

    var n = this,
    i = this.app.pluginManager.getPlugin("hsw.plugin.render.Plugin"),
    o = this.alterCams[this.alterIndex];
    o  &&  (this.app.is2DViewActive()  &&  this.app.switchPrimaryViewMode(HSApp.View.ViewModeEnum.FirstPerson), i.setCameraForRender({

        type: "firstperson",
        camera: o
    }, t)), this.alterCams.length > 0  &&  (this.alterIndex = ++this.alterIndex % this.alterCams.length);
var a = [{

        index: 1,
        label: ResourceManager.getString("toolBar_snapshot_snapshot")
    }];
this.alterCams.length > 1 ? a.unshift({

    index: 0,
    label: ResourceManager.getString("homegpt_render_cam_point_switch_next")
}) : a.push({

index: 0,
label: ResourceManager.getString("homegpt_render_cam_point_cancel_tip")
});
var r = ResourceManager.getString(o ? "homegpt_render_cam_point_confirm_tip" : "homegpt_render_confirm_tip");
this.onQuerySelection(r, a, (function(i) {

    1  ==  i ? (e.result = {

        actionType: "apply"
    }, n.onProcess(ResourceManager.getString("homegpt_render_sumbit_process")), n._submitRender(e), (0, g.trackLog)("Home.Copilot.Render.Confirm", "点击确认渲染")) : 0  ==  i  &&  (n.alterCams.length > 1 ? (e.result = {

    actionType: "reapply"
}, n._queryForViewpointSelection(e, t), (0, g.trackLog)("Home.Copilot.Render.Switch", "点击切换视角")) : (e.result = {

actionType: "cancel"
}, n.onFinish("cancel", ResourceManager.getString("project_render_cancel"), e), (0, g.trackLog)("Home.Copilot.Render.Cancel", "点击取消渲染")))
}))
}
}, {

key: "_getCameraRoom",
value: function(e, t) {

    var n, i = this;
    return Object.values(this.app.floorplan.scene.activeLayer.floorSlabs).forEach((function(o) {

        Object.values(o.faces.top).forEach((function(o) {

            o instanceof h.HSCore.Model.Floor  &&  ((!t  ||  t  &&  o.roomType   == =  t)  &&  function(t) {

                if (!n) {

                    var o = i.app.geometryManager.getGeometryObject(t.id);
                    if (o) {

                        var a = o.provider.getFacePath(t);
                        h.HSCore.Util.Math.isPointInPolygon(e, a)  &&  (n = t)
                    }
            }
    }(o))
}))
})), n
}
}, {

key: "_ensureAlbumQuit",
value: (n = (0, p.default)(o.default.mark((function e() {

    var t;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return t = HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.renderImageBrowserPlugin.Plugin"), e.abrupt("return", new Promise((function(e, n) {

                t  &&  t.quitAlbum  &&  t.getIsInImageBrowserEnv  &&  t.getIsInImageBrowserEnv() ? (t.quitAlbum(), setTimeout((function() {

                    e()
                }), 500)) : e()
        })));
    case 1:
    case "end":
    return e.stop()
}
}), e)
}))), function() {

return n.apply(this, arguments)
})
}, {

key: "onExecute",
value: function(e) {

    this.alterCams.length = 0;
    var t = e.params;
    if ("Others"  ! ==   e.params.subType) {

        var n = t.selectedId  ||  t.roomId,
        i = t.selectedId ? void 0 : t.roomType,
        o = (0, g.getRoomsByIdOrType)(t.roomId, t.roomType);
        if ((n  ||  i)  &&  0   == =  o.length) return e.isFuncDone = !0, void this.onFinish("fail", ResourceManager.getString("homegpt_render_empty_rooms"), e);
        var a = t.subType,
        r = a.toLowerCase(),
        s = this.app.pluginManager.getPlugin("hsw.plugin.render.Plugin"),
        l = s  &&  s.getIntelligentCams  &&  s.setCameraForRender  &&  s.getSubRenderConfig  &&  s.setCameraQualityAndRatio;
        if (t  &&  a  &&  ("panorama"   == =  r  ||  t.ratio)  &&  t.quality  &&  l) {

            e.isFuncDone = !0, t = y(y({
            }, C[r]), e.params);
        var c = s.getSubRenderConfig()[r];
        if (!this.checkParams(r, t, c, e)) return;
        ["image", "panorama", "aerial", "topview"].includes(r) ? o.length > 1 ? this.showMultipleRoomTypesSelect({

            payloads: o,
            renderPlugin: s,
            cfg: c,
            formatType: r,
            params: t,
            messageObj: e
        }) : this.renderAction(s, c, r, t, e) : this.onFinish("success", e.reply, e)
} else this.onFinish("success", e.reply, e)
} else try {

var u = JSON.parse(e.reply);
this.onFinish("success", {

    type: "dropDown",
    data: y({

        items: [{

                label: ResourceManager.getString("toolBar_snapshot_snapshot_image"),
                content: "* ".concat(ResourceManager.getString("plugin_render_quality"), "：1K、2K、4K \n* ").concat(ResourceManager.getString("plugin_render_aspect_ratio"), ": '16:9'、 '9:16'、'4:3'、'3:4'、'1:1'、'5:6'、'2:1'")
            }, {

            label: ResourceManager.getString("render_header_panaroma"),
            content: "* ".concat(ResourceManager.getString("plugin_render_quality"), "：2K、4K、8K、12K")
        }, {

        label: ResourceManager.getString("render_header_aerial"),
        content: "* ".concat(ResourceManager.getString("plugin_render_quality"), "：1K、2K、4K\n* ").concat(ResourceManager.getString("plugin_render_aspect_ratio"), ": '16:9'、 '9:16'、'4:3'、'3:4'、'1:1'、'5:6'、'2:1'")
    }, {

    label: ResourceManager.getString("render_header_topview"),
    content: "* ".concat(ResourceManager.getString("plugin_render_quality"), "：1K、2K、4K\n* ").concat(ResourceManager.getString("plugin_render_aspect_ratio"), ": '16:9'、 '9:16'、'4:3'、'3:4'、'1:1'、'5:6'、'2:1'")
}]
}, u)
}, e)
} catch (t) {

this.onFinish("success", e.reply, e)
}
}
}, {

key: "renderAction",
value: function(e, t, n, i, o) {

    var a = this;
    this._ensureAlbumQuit().then((function() {

        return new Promise((function(o, r) {

            var s, l;
            (a.app.activeEnvironmentId  ! ==   HSFPConstants.Environment.Render  ||  null  ! ==   (s = a.app.pluginManager.getPlugin("hsw.plugin.renderImageBrowserPlugin.Plugin"))  &&  void 0  ! ==   s  &&  null  ! ==   (l = s.getIsInImageBrowserEnv)  &&  void 0  ! ==   l  &&  l.call(s))  &&  a.onStart(ResourceManager.getString("homegpt_render_enter_render_process")), e.getHandler().start(n, void 0, void 0, void 0, void 0, !0), setTimeout((function() {

                if (t) {

                    var n = 0,
                    a = t.find((function(e, t) {

                        return !(!e.label  ||  !e.label.includes(i.quality))  &&  (n = e.id ? e.id : t, !0)
                    }));
                a  ||  (a = t[0], n = a.id  ||  0);
                var r = 1,
                s = 0,
                l = 1e5,
                c = i.ratio.split(":");
                if (2  ==  c.length) {

                    var u = parseInt(c[0]) / parseInt(c[1]);
                    isNaN(u)  ||  0  ==  u  ||  (r = u)
                }
            if (a.ratios)
            for (var d = 0; d < a.ratios.length; ++d) {

                var p = a.ratios[d],
                h = Math.abs(p.w / p.h - r);
                h < l  &&  (l = h, s = d)
            }
        e.setCameraQualityAndRatio(n, s)
    }
o()
}), 1e3)
}))
})).then((function() {

return ["image", "panorama"].includes(n) ? (a.onStart(ResourceManager.getString("homegpt_render_enter_smart_camera_perspective_proess")), a._getIntelligentCamData(e).then((function(e) {

    if (a.alterIndex = 0, a.alterCams.length = 0, e.isPrepared) {

        var t = "image"  ==  n ? e.intelligenceImageCameraList : e.intelligencePanoCameraList;
        if (t.length > 0) {

            var r = i.inputRoomId  ||  i.roomId;
            t.forEach((function(e) {

                var t = a._getCameraRoom(e.camera, i.roomType);
                t  &&  (!r  ||  r  &&  t.id  ==  r)  &&  a.alterCams.push(e.camera)
            }))
    }
}
return a._queryForViewpointSelection(o, n), Promise.resolve()
}))) : (a._queryForViewpointSelection(o, n), Promise.resolve())
})).catch((function(e) {

a.onFinish("fail", ResourceManager.getString("project_render_failed_long"), o)
}))
}
}, {

key: "checkParams",
value: function(e, t, n, i) {

    var o = this,
    a = t.ratio.replace(/\s/g, ""),
    r = t.quality.replace(/\s/g, ""),
    s = "panorama"   == =  e ? [] : ["16:9", "9:16", "4:3", "3:4", "1:1", "5:6", "2:1"],
    l = n.filter((function(e) {

        return o._isSubRenderTypeSupport(e.subRenderType)
    })).map((function(e) {

    return e.displayName
})),
c = "".concat(ResourceManager.getString("toolBar_snapshot_snapshot_".concat(e)), " ").concat(ResourceManager.getString("homegpt_render_params_tip"), " "),
u = !0;
return s.length > 0  &&  !s.includes(a)  &&  (c  +=  "".concat(ResourceManager.getString("homegpt_render_params_ratios"), ": ").concat(s.join(", ")), u = !1), l.length > 0  &&  !l.includes(r)  &&  (c  +=  u ? "" : ", ", c  +=  "".concat(ResourceManager.getString("homegpt_render_params_qualities"), ": ").concat(l.join(", ")), u = !1), !!u  ||  (i.reply = c, this.onFinish("fail", c, i), !1)
}
}, {

key: "showMultipleRoomTypesSelect",
value: function(e) {

    var t, n = this,
    i = e.payloads,
    o = e.renderPlugin,
    r = e.cfg,
    s = e.formatType,
    l = e.params,
    c = e.messageObj,
    u = [{

            index: 1,
            label: ResourceManager.getString("homegpt_layout_room_confirm")
        }, {

        index: 0,
        label: ResourceManager.getString("homegpt_render_cam_point_cancel_tip")
    }],
d = i.map((function(e) {

    return {

        label: (null  ==  e ? void 0 : e.roomTypeDisplayName)  ||  ResourceManager.getString("model_roomtype_".concat(null  ==  e ? void 0 : e.roomType.replace(/\s/g, ""))),
        value: null  ==  e ? void 0 : e.id,
        room: e
    }
})),
p = [];
(t = p).push.apply(t, (0, a.default)(i.filter((function(e) {

    return e.id   == =  d[0].value
})))), (0, g.selectedTargetRoom)(d[0].room);
var h = {

    type: "radio",
    options: d,
    value: d[0].value,
    onChange: function(e) {

        var t = i.filter((function(t) {

            return e   == =  t.id
        }));
    (0, g.selectedTargetRoom)(t[0]), p = t
}
};
this.onQuerySelection(ResourceManager.getString("homegpt_render_mutiple_room_type_tip"), u, (function(e) {

    1  ==  e ? p.length > 0 ? (l.roomId = p[0].id, l.roomType = p[0].roomType, n.renderAction(o, r, s, l, c)) : n.onFinish("success", ResourceManager.getString("homegpt_layout_mutiple_room_type_not_choose"), c) : 0  !=  e  &&  -1  !=  e  ||  n.onFinish("cancel", ResourceManager.getString("homegpt_layout_mutiple_room_type_cancel_choose"), c)
}), h), (0, g.trackLog)("Home.Copilot.Render.InputMultipleRoomType", "多个房间渲染选择弹框曝光")
}
}], [{

key: "getId",
value: function() {

    return f.OperationId.RenderSubmit
}
}]);
var n
}(f.BaseOperation)
}
