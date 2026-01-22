/**
 * Module: module_700537
 * Original ID: 700537
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.getIntelligenceCameras = void 0;
var a = o(n(796219)),
i = o(n(751224)),
r = o(n(797560)),
l = o(n(196341));

function s(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var o = Object.getOwnPropertySymbols(e);
        t  &&  (o = o.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, o)
}
return n
}

function c(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? s(Object(n), !0).forEach((function(t) {

        (0, r.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : s(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function u(e, t) {

    if (-1  ! ==   e.indexOf(".json.gzip")) {

        var n = l.default.gzip(t),
        o = new Blob([n], {

            type: "application/json;
            "
        });
    return NWTK.ajax.put(e, o, {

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
var d = {

    _stop: !1,
    _interval: null,
    start: function() {

        var e = this,
        t = function() {

            var t = (0, i.default)(a.default.mark((function t() {

                var n, o, i, r, l, s, c;
                return a.default.wrap((function(t) {

                    for (;;) switch (t.prev = t.next) {

                        case 0:
                        return e._stop = !1, n = HSApp.App.getApp(), o = n.designMetadata.get("designId"), t.next = 1, NWTK.mtop.Render.videoSmartGenerateUrl({

                            data: {

                                designId: o
                            }
                    }).then((function(e) {

                    return e.data.result
                }));
            case 1:
            if (i = t.sent) {

                t.next = 2;
                break
            }
        return t.abrupt("return", {
        });
    case 2:
    return r = i.houseDataUrl.replace("http://", "https://"), l = r.split("?")[0], s = HSApp.Util.Recommend.getDataForAutoStyler(!0, void 0, void 0), t.next = 3, u(r, s);
    case 3:
    if (!e._stop) {

        t.next = 4;
        break
    }
return t.abrupt("return", {
});
case 4:
return c = i.id, t.next = 5, NWTK.mtop.Render.videSmartGenerateData({

    data: {

        taskId: c,
        designId: o,
        houseData: l
    }
});
case 5:
if (t.sent, !e._stop) {

    t.next = 6;
    break
}
return t.abrupt("return", {
});
case 6:
return t.abrupt("return", {

    designId: o,
    taskId: c
});
case 7:
case "end":
return t.stop()
}
}), t)
})));
return function() {

    return t.apply(this, arguments)
}
}();
return new Promise((function(n, o) {

    t().then((function(t) {

        if (!t.designId  ||  !t.taskId) return n(), void e.end();
        var a = +new Date;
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

        o(), e.end()
    } else o(), e.end()
})), +new Date - a > 3e5  &&  (o(), e.end())
}), 2e3)
}))
}))
},
end: function() {

    this._stop = !0,
    this._interval  &&  (window.clearInterval(this._interval), this._interval = null)
}
},
p = function(e, t) {

    var n = [];
    return t.forEach((function(t) {

        var o = Object.keys(t)[0],
        a = t[o].camera_single;
        "pano"   == =  e  &&  (a = t[o].camera_sphere), a.forEach((function(e, t) {

            var a = e.camera,
            i = function(e) {

                var t = new THREE.Vector2(e.target_x - e.x, e.target_y - e.y),
                n = t.length(),
                o = (e.target_z - e.z) / (n  ||  1);
                return t.normalize(), c(c({
                }, e), {
            }, {

            target_x: e.x + t.x,
            target_y: e.y + t.y,
            target_z: e.z + o
        })
}({

x: a.pos[0],
y: a.pos[1],
z: a.pos[2],
target_x: a.target[0],
target_y: a.target[1],
target_z: a.target[2],
horizontal_fov: a.fov,
clip: a.near > .1
});
Object.assign(a, i);
var r, l, s, u = (r = o, l = HSApp.App.getApp().floorplan, s = null, l.forEachRoom((function(e) {

    e.ID   == =  r  &&  (s = e)
})), s);
u  &&  (e.roomTypeDisplayName = function(e) {

    return e ? ""  ! ==   e.roomTypeDisplayName  &&  void 0  ! ==   e.roomTypeDisplayName  ||  !ResourceManager ? e.roomTypeDisplayName : ResourceManager.getString("model_roomtype_" + e.roomType)  ||  ResourceManager.getString("model_roomtype_none") : ""
}(u) + "-" + (t + 1)), n.push(e)
}))
})),
n
};
t.getIntelligenceCameras = function() {

    var e = window.T3D,
    t = e.Rectangle,
    n = e.Vector3,
    o = HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.render.Plugin").getHandler();
    return d.start().then((function(e) {

        if (e  &&  e.layout_wander  &&  e.layout_wander.room_wander) {

            var a = (h = e.layout_wander.room_wander, f = e.room_sort, v = [], f.forEach((function(e) {

                v.push((0, r.default)({
                }, e, h[e]))
        })), v),
    i = p("image", a),
    l = p("pano", a),
    s = new t(0, 0, 96, 54),
    c = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.T3dCapture),
    u = [],
    d = i.concat(l),
    g = document.createElement("canvas");
    g.setAttribute("width", 96), g.setAttribute("height", 54);
    var m = g.getContext("2d");
    return d.forEach((function(e) {

        var t = e.camera,
        a = t.pos,
        i = t.target,
        r = t.up,
        l = new THREE.Vector3(t.x - t.target_x, t.y - t.target_y, t.z - t.target_z);
        t.pitch = THREE.Math.radToDeg(l.angleTo(new THREE.Vector3(0, 0, 1))) - 90;
        var d = new Promise((function(l, u) {

            window.T3D.App.Instance.update(0);
            var d = o.getUI().midH,
            p = o.getUI().getCanvasSize(),
            h = o.viewFovToRealFov(d  ||  540, p.h, t.fov) / 180 * Math.PI,
            f = 2 * Math.atan(Math.tan(.5 * h) * (16 / 9)) / Math.PI * 180;
            c.update(f, t.near, t.far, s, new n(a[0], a[2], -a[1]), new n(i[0], i[2], -i[1]), new n(r[0], r[1], r[2]), (function(t) {

                var n = function(e, t, n) {

                    for (var o = new Uint8ClampedArray(t * n * 4), a = 0; a < n; ++a)
                    for (var i = 0; i < t; ++i) {

                        var r = (n - 1 - a) * t + i,
                        l = a * t + i;
                        o[4 * l + 0] = e[4 * r + 0], o[4 * l + 1] = e[4 * r + 1], o[4 * l + 2] = e[4 * r + 2], o[4 * l + 3] = e[4 * r + 3]
                    }
                return o
            }(t, 96, 54),
        o = new ImageData(n, 96, 54);
        m.putImageData(o, 0, 0);
        var a = g.toDataURL("image/jpeg");
        Object.assign(e, {

            thumbnail: a
        }), l()
}))
}));
u.push(d)
})), Promise.all(u).then((function(e) {

return c.finish(), {

    imageCamera: i,
    panoCamera: l
}
}))
}
var h, f, v
})).catch((function(e) {
}))
}
}
