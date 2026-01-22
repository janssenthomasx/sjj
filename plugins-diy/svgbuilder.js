/**
 * Module: SvgBuilder
 * Original ID: 917412
 * Exports: SvgRawBuilder, SvgMinimapBuilder, SvgBuilder
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SvgRawBuilder = t.SvgMinimapBuilder = t.SvgBuilder = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = n(183542),
l = n(165174),
s = n(121873),
c = n(414201),
d = n(20015),
u = n(688674),
p = n(823500),
g = n(126802),
f = n(241721),
h = n(157475),
m = n(284218);
t.SvgBuilder = function() {

    return (0, i.default)((function e(t) {

        (0, o.default)(this, e), this._svg = void 0, this._app = void 0, this._position = void 0, this._svgoutline = void 0, this._svg = [], this._app = t, this._position = void 0
    }), [{

        key: "build",
        value: function(e, t) {

            var n = this,
            a = this._app,
            o = new r.SvgContext(e, t);
            this._svgoutline = new r.SvgOutline(a, o), this._svg.push(this._svgoutline), this._svg.push(new d.SvgRooms(a, o, e)), e.ignoreOpening  ||  (this._svg.push(new l.SvgOpenings(a, o)), this._svg.push(new c.SvgCornerWindows(a, o)));
            var i = o.pageSetting();
            !e.withPaint  &&  i.compass.visible  &&  this._svg.push(new p.SvgCompass(a, o)), e.withPaint  &&  this._svg.push(new s.SvgDoorStones(a, o)), i.entry.visible  &&  this._svg.push(new p.SvgEntry(a, o, e.lang)), this._svg.push(new f.SvgContents(a, o, e.isNoContent)), this._svg.push(new g.SvgWalls(a, o));
            var m = this._app.floorplan.scene.outdoorLayer,
            y = this._app.floorplan.scene.outdoorLayer,
            _ = this._app.floorplan.scene.rootLayer;
            if (!e.thumbnail2D) {

                0  ! ==   Object.keys(m).length  &&  y   == =  _  ||  this._svg.push(new u.SvgDimensions(a, o));
                var v = (adskUser  &&  adskUser.watermark  ||  {

                    useful: !0
                }).useful;
            !e.withPaint  &&  i.logo.visible  &&  v  &&  this._svg.push(new p.SvgLogo(a, o))
        }
    var C = this._svg.map((function(e) {

        return e.export()
    }));
return Promise.all(C).then((function() {

    return h.Util.logger.debug("draw end return node outerHTML"), n._position = o.getPositionInfo(), o.pageSetting().isOmitSize  &&  o.context().attr({

        width: null,
        height: null
    }), o.context().node.outerHTML
}))
}
}, {

key: "getPositionInfo",
value: function() {

    return this._position
}
}])
}(),
t.SvgRawBuilder = function() {

    return (0, i.default)((function e(t) {

        (0, o.default)(this, e), this._svg = void 0, this._app = void 0, this._svg = [], this._app = t
    }), [{

        key: "build",
        value: function(e) {

            var t = this._app,
            n = new r.SvgRawContext((0, m.getExportSetting)(m.ENUM_EXPORT_TYPE.Thumbnail2DPage), e);
            this._svg.push(new r.SvgOutline(t, n)), this._svg.push(new d.SvgRooms(t, n, e)), this._svg.push(new l.SvgOpenings(t, n)), this._svg.push(new c.SvgCornerWindows(t, n)), this._svg.push(new p.SvgEntry(t, n)), e.isNoContent  ||  this._svg.push(new f.SvgContents(t, n));
            var a = this._svg.map((function(e) {

                return e.export()
            }));
        return Promise.all(a).then((function() {

            return h.Util.logger.debug("draw end return node outerHTML"), n.context().node.outerHTML
        }))
}
}])
}(),
t.SvgMinimapBuilder = function() {

    return (0, i.default)((function e(t) {

        (0, o.default)(this, e), this._app = void 0, this._svg = void 0, this._app = t, this._svg = []
    }), [{

        key: "build",
        value: function(e) {

            var t = this._app,
            n = new r.SvgMinimapContext(t, (0, m.getExportSetting)(m.ENUM_EXPORT_TYPE.Minimap), e);
            return this._svg.push(new r.SvgOutline(t, n)), this._svg.push(new d.SvgRooms(t, n, e)), this._svg.push(new l.SvgOpenings(t, n)), this._svg.push(new c.SvgCornerWindows(t, n)), this._svg.forEach((function(e) {

                e.exportM()
            })), n.setupPage(), h.Util.logger.debug("draw end return node outerHTML"), n.context().node.outerHTML
    }
}])
}()
}
