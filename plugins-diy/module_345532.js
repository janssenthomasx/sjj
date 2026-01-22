/**
 * Module: module_345532
 * Original ID: 345532
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(117767)),
l = a(n(350732)),
s = a(n(262357)),
c = a(n(810298)),
d = a(n(400131)),
u = a(n(538152)),
p = a(n(653648)),
g = a(n(810691)),
f = a(n(419118)),
h = t.default = function() {

    function e() {

        (0, o.default)(this, e),
        this._textures = void 0,
        this._openings = void 0,
        this._openingsByName = void 0,
        this._tilesAndStones = void 0,
        this._brickTextures = void 0,
        this._textures = new Map,
        this._openings = new Map,
        this._openingsByName = new Map,
        this._tilesAndStones = [],
        this._brickTextures = new Map
    }
return (0, i.default)(e, [{

        key: "load",
        value: function(t, n) {

            var a = this;
            this._textures.clear();
            var o = [{

                    name: e.Constants.m1,
                    img: r.default,
                    width: 800,
                    height: 800
                }, {

                name: e.Constants.m2,
                img: l.default,
                width: 1560,
                height: 740
            }, {

            name: e.Constants.m3,
            img: s.default,
            width: 450,
            height: 350
        }, {

        name: e.Constants.m4,
        img: c.default,
        width: 500,
        height: 500
    }, {

    name: e.Constants.m5,
    img: d.default,
    width: 520,
    height: 1140
}, {

name: e.Constants.m6,
img: u.default,
width: 1e3,
height: 1e3
}, {

name: e.Constants.logo1,
img: p.default,
width: 131,
height: 27
}, {

name: e.Constants.logo2,
img: g.default,
width: 145,
height: 28
}, {

name: e.Constants.compass,
img: f.default,
width: 23,
height: 26.8
}];
o.forEach((function(e) {

    var i = e.img;
    n(i, function(n) {

        var a = {

            url: n,
            width: e.width,
            height: e.height
        };
    this._textures.set(e.name, a), this._textures.size   == =  o.length  &&  t("done")
}.bind(a))
}))
}
}, {

key: "loadBrickMaterialByUrl",
value: function(t, n) {

    if (this._brickTextures.has(n)) t("exsit");
    else {

        var a = n.replace("http://", "https://");
        a  +=  "?x-oss-process=image/resize, w_400, h_400, m_lfit, limit_0", e.toDataURL(a, function(e) {

            e = ".png"   == =  n.substring(n.length - 4) ? e.replace("data:application/octet-stream", "data:image/png") : e.replace("data:application/octet-stream", "data:image/jpeg"), this._brickTextures.set(n, e), t(e)
        }.bind(this))
}
}
}, {

key: "getBrickTexture",
value: function(e) {

    return this._brickTextures.get(e)
}
}, {

key: "_getTileAndStone",
value: function(e) {

    var t = this._tilesAndStones.findIndex((function(t) {

        return t.seekId   == =  e.seekId  &&  t.color   == =  e.color  &&  HSCore.Util.Math.nearlyEquals(t.size.x, e.size.x)  &&  HSCore.Util.Math.nearlyEquals(t.size.y, e.size.y)
    }));
return -1  ! ==   t ? this._tilesAndStones[t] : void 0
}
}, {

key: "addTileAndStone",
value: function(e) {

    var t = this._getTileAndStone(e);
    if (t) void 0   == =  t.color  &&  (t.count  +=  e.count);
    else {

        var n = this._tilesAndStones.findIndex((function(t) {

            return t.seekId   == =  e.seekId
        }));
    - 1   == =  n ? this._tilesAndStones.push(e) : this._tilesAndStones.splice(n, 0, e)
}
}
}, {

key: "clearTilesAndStones",
value: function() {

    this._tilesAndStones.length = 0, this._brickTextures.clear()
}
}, {

key: "getBom",
value: function() {

    return this._tilesAndStones
}
}, {

key: "setTexture",
value: function(e, t) {

    this._textures  &&  this._textures.set(e, t)
}
}, {

key: "lookup",
value: function(e) {

    if (this._textures) return this._textures.get(e)
}
}, {

key: "buildOpeinings",
value: function(e) {

    var t, n = this,
    a = (null   == =  (t = e._pageSetting)  ||  void 0   == =  t ? void 0 : t.openingStyleOverrides)  ||  {
    },
o = [{

        url: "https://jr-prod-pim-products.oss-cn-beijing.aliyuncs.com/svg/double_swinging_door1.svg",
        name: "double_swinging_door1.svg",
        get svg() {

            var e = a[this.name]  ||  {
            },
        t = e.base,
        n = e.background,
        o = e.swing,
        i = e.swingPath;
        return {

            base: '\n <g id="base">\n <polyline fill='.concat((null  ==  t ? void 0 : t.fill)  ||  "#FFFFFF", " stroke=").concat((null  ==  t ? void 0 : t.stroke)  ||  "#000000", " stroke-width=").concat((null  ==  t ? void 0 : t.strokeWidth)  ||  "2", ' stroke-miterlimit="10" points="-49, 10 -49, 1 -45, 1 -45, 10 " hsw-stroke-originalwidth="2" />\n <polyline fill=').concat((null  ==  t ? void 0 : t.fill)  ||  "#FFFFFF", " stroke=").concat((null  ==  t ? void 0 : t.stroke)  ||  "#000000", " stroke-width=").concat((null  ==  t ? void 0 : t.strokeWidth)  ||  "2", ' stroke-miterlimit="10" points="45, 10 45, 1 49, 1 49, 10 " hsw-stroke-originalwidth="2" />\n <line id="left" fill="none" stroke=').concat((null  ==  t ? void 0 : t.stroke)  ||  "#000000", " stroke-width=").concat((null  ==  t ? void 0 : t.strokeWidth)  ||  "2", ' stroke-miterlimit="10" x1="-49" y1="-10" x2="-49" y2="10" hsw-stroke-originalwidth="2" />\n <line id="right" fill="none" stroke=').concat((null  ==  t ? void 0 : t.stroke)  ||  "#000000", " stroke-width=").concat((null  ==  t ? void 0 : t.strokeWidth)  ||  "2", ' stroke-miterlimit="10" x1="49" y1="-10" x2="49" y2="10" hsw-stroke-originalwidth="2" />\n </g>'),
            background: '\n <rect id="background" fill='.concat((null  ==  n ? void 0 : n.fill)  ||  "#FFFFFF", " stroke=").concat((null  ==  n ? void 0 : n.stroke)  ||  "none", " stroke-width=").concat((null  ==  n ? void 0 : n.strokeWidth)  ||  "0", ' width="100" height="20" x="-50" y="-10"/>'),
            swing: '\n <g id="swing">\n <path fill='.concat((null  ==  i ? void 0 : i.fill)  ||  "#FFFFFF", " fill-opacity=").concat((null  ==  i ? void 0 : i.fillOpacity)  ||  "0.2", " stroke=").concat((null  ==  i ? void 0 : i.stroke)  ||  "#000000", ' stroke-miterlimit="10" d="M-16.003, 10C-17.277, 25.561, -29.294, 38.037, -43.997, 37.992L-49, 10" hsw-stroke-originalwidth="1" />\n <path fill=').concat((null  ==  i ? void 0 : i.fill)  ||  "#FFFFFF", " fill-opacity=").concat((null  ==  i ? void 0 : i.fillOpacity)  ||  "0.2", " stroke=").concat((null  ==  i ? void 0 : i.stroke)  ||  "#000000", ' stroke-miterlimit="10" d="M43.987, 68.48C13.01, 68.568, -12.31, 42.508, -14.993, 10L45, 10" hsw-stroke-originalwidth="1" />\n <polyline fill=').concat((null  ==  o ? void 0 : o.fill)  ||  "#FFFFFF", " stroke=").concat((null  ==  o ? void 0 : o.stroke)  ||  "#000000", " stroke-width=").concat((null  ==  o ? void 0 : o.strokeWidth)  ||  "2", ' stroke-miterlimit="10" points="-45, 10 -45, 37.5 -49, 37.5 -49, 10 " hsw-stroke-originalwidth="2" />\n <polyline fill=').concat((null  ==  o ? void 0 : o.fill)  ||  "#FFFFFF", " stroke=").concat((null  ==  o ? void 0 : o.stroke)  ||  "#000000", " stroke-width=").concat((null  ==  o ? void 0 : o.strokeWidth)  ||  "2", ' stroke-miterlimit="10" points="49, 10 49, 68 45, 68 45, 10 " hsw-stroke-originalwidth="2" />\n </g>'),
            width: 110,
            height: 79
        }
}
}, {

url: "https://jr-prod-pim-products.oss-cn-beijing.aliyuncs.com/svg/sliding_double_door.svg",
name: "sliding_double_door.svg",
get svg() {

    var e = a[this.name]  ||  {
    },
t = e.base,
n = e.background;
return {

    base: '\n <g id="base">\n <line id="left" fill="none" stroke='.concat((null  ==  t ? void 0 : t.stroke)  ||  "#000000", " stroke-width=").concat((null  ==  t ? void 0 : t.strokeWidth)  ||  "2", ' stroke-miterlimit="10" x1="-49" y1="-10" x2="-49" y2="10" hsw-stroke-originalwidth="2" />\n <line id="right" fill="none" stroke=').concat((null  ==  t ? void 0 : t.stroke)  ||  "#000000", " stroke-width=").concat((null  ==  t ? void 0 : t.strokeWidth)  ||  "2", ' stroke-miterlimit="10" x1="49" y1="-10" x2="49" y2="10" hsw-stroke-originalwidth="2" />\n <g id="doors">\n <rect id="door2" x="-47.5" y="-3.35" fill=').concat((null  ==  t ? void 0 : t.fill)  ||  "#FFFFFF", " stroke=").concat((null  ==  t ? void 0 : t.stroke)  ||  "#000000", ' stroke-miterlimit="10" width="50" height="3.35" hsw-stroke-originalwidth="1" />\n <rect id="door1" x="-2.5" y="0" fill=').concat((null  ==  t ? void 0 : t.fill)  ||  "#FFFFFF", " stroke=").concat((null  ==  t ? void 0 : t.stroke)  ||  "#000000", ' stroke-miterlimit="10" width="50" height="3.35" hsw-stroke-originalwidth="1" />\n </g>\n </g>'),
    background: '\n <rect id="background" fill='.concat((null  ==  n ? void 0 : n.fill)  ||  "#FFFFFF", ' width="100" height="20" x="-50" y="-10"/>'),
    width: 100,
    height: 20
}
}
}, {

url: "https://jr-prod-pim-products.oss-cn-beijing.aliyuncs.com/svg/swinging_door.svg",
name: "swinging_door.svg",
get svg() {

    var e = a[this.name]  ||  {
    },
t = e.base,
n = e.background,
o = e.swing,
i = e.swingPath;
return {

    base: '\n <g id="base">\n <polyline fill='.concat((null  ==  t ? void 0 : t.fill)  ||  "#FFFFFF", " stroke=").concat((null  ==  t ? void 0 : t.stroke)  ||  "#000000", " stroke-width=").concat((null  ==  t ? void 0 : t.strokeWidth)  ||  "2", ' stroke-miterlimit="10" points="-49, 10 -49, 1 -41, 1 -41, 10 " hsw-stroke-originalwidth="2" />\n <line id="right" fill="none" stroke=').concat((null  ==  t ? void 0 : t.stroke)  ||  "#000000", " stroke-width=").concat((null  ==  t ? void 0 : t.strokeWidth)  ||  "2", ' stroke-miterlimit="10" x1="49" y1="-10" x2="49" y2="10" hsw-stroke-originalwidth="2" />\n <line id="left" fill="none" stroke=').concat((null  ==  t ? void 0 : t.stroke)  ||  "#000000", " stroke-width=").concat((null  ==  t ? void 0 : t.strokeWidth)  ||  "2", ' stroke-miterlimit="10" x1="-49" y1="-10" x2="-49" y2="10" hsw-stroke-originalwidth="2" />\n </g>'),
    background: '\n <rect id="background" fill='.concat((null  ==  n ? void 0 : n.fill)  ||  "#FFFFFF", " stroke=").concat((null  ==  n ? void 0 : n.stroke)  ||  "none", " stroke-width=").concat((null  ==  n ? void 0 : n.strokeWidth)  ||  "0", ' width="100" height="20" x="-50" y="-10"/>'),
    swing: '\n <g id="swing">\n <path id="swing_x5F_light" fill='.concat((null  ==  i ? void 0 : i.fill)  ||  "#FFFFFF", " fill-opacity=").concat((null  ==  i ? void 0 : i.fillOpacity)  ||  "0.2", " stroke=").concat((null  ==  i ? void 0 : i.stroke)  ||  "#000000", ' stroke-miterlimit="10" d="M49, 10C44.315, 59.753, 6.392, 99.639, -41, 99L-41, 10" hsw-stroke-originalwidth="1" hsw-stroke-plan="light"/>\n <polyline fill=').concat((null  ==  o ? void 0 : o.fill)  ||  "#FFFFFF", " stroke=").concat((null  ==  o ? void 0 : o.stroke)  ||  "#000000", " stroke-width=").concat((null  ==  o ? void 0 : o.strokeWidth)  ||  "2", ' stroke-miterlimit="10" points="-41, 10 -41, 99 -49, 99 -49, 10 " hsw-stroke-originalwidth="2" />\n </g>'),
    width: 100,
    height: 110
}
}
}, {

url: "https://jr-prod-pim-products.oss-cn-beijing.aliyuncs.com/svg/swinging_door1.svg",
name: "swinging_door.svg",
get svg() {

    var e = a[this.name]  ||  {
    },
t = e.base,
n = e.background,
o = e.swing,
i = e.swingPath;
return {

    base: '\n <g id="base">\n <polyline fill='.concat((null  ==  t ? void 0 : t.fill)  ||  "#FFFFFF", " stroke=").concat((null  ==  t ? void 0 : t.stroke)  ||  "#000000", " stroke-width=").concat((null  ==  t ? void 0 : t.strokeWidth)  ||  "2", ' stroke-miterlimit="10" points="-49, 10 -49, 1 -41, 1 -41, 10 " hsw-stroke-originalwidth="2" />\n <line id="right" fill="none" stroke=').concat((null  ==  t ? void 0 : t.stroke)  ||  "#000000", " stroke-width=").concat((null  ==  t ? void 0 : t.strokeWidth)  ||  "2", ' stroke-miterlimit="10" x1="49" y1="-10" x2="49" y2="10" hsw-stroke-originalwidth="2" />\n <line id="left" fill="none" stroke=').concat((null  ==  t ? void 0 : t.stroke)  ||  "#000000", " stroke-width=").concat((null  ==  t ? void 0 : t.strokeWidth)  ||  "2", ' stroke-miterlimit="10" x1="-49" y1="-10" x2="-49" y2="10" hsw-stroke-originalwidth="2" />\n </g>'),
    background: '\n <rect id="background" fill='.concat((null  ==  n ? void 0 : n.fill)  ||  "#FFFFFF", " stroke=").concat((null  ==  n ? void 0 : n.stroke)  ||  "none", " stroke-width=").concat((null  ==  n ? void 0 : n.strokeWidth)  ||  "0", ' width="100" height="20" x="-50" y="-10"/>'),
    swing: '\n <g id="swing">\n <path id="swing_x5F_light" fill='.concat((null  ==  i ? void 0 : i.fill)  ||  "#FFFFFF", " fill-opacity=").concat((null  ==  i ? void 0 : i.fillOpacity)  ||  "0.2", " stroke=").concat((null  ==  i ? void 0 : i.stroke)  ||  "#000000", ' stroke-miterlimit="10" d="M49, 10C44.315, 59.753, 6.392, 99.639, -41, 99L-41, 10" hsw-stroke-originalwidth="1" hsw-stroke-plan="light"/>\n <polyline fill=').concat((null  ==  o ? void 0 : o.fill)  ||  "#FFFFFF", " stroke=").concat((null  ==  o ? void 0 : o.stroke)  ||  "#000000", " stroke-width=").concat((null  ==  o ? void 0 : o.stroke)  ||  "2", ' stroke-miterlimit="10" points="-41, 10 -41, 99 -49, 99 -49, 10 " hsw-stroke-originalwidth="2" />\n </g>'),
    width: 100,
    height: 110
}
}
}, {

url: "https://jr-prod-pim-products.oss-cn-beijing.aliyuncs.com/svg/folding_door2-2.svg",
name: "folding_door2-2.svg",
svg: {

    base: '\n <g id="base">\n <line id="left" fill="none" stroke="#000000" stroke-width="2" stroke-miterlimit="10" x1="-49" y1="-10" x2="-49" y2="10" hsw-stroke-originalwidth="2" />\n <line id="right" fill="none" stroke="#000000" stroke-width="2" stroke-miterlimit="10" x1="49" y1="-10" x2="49" y2="10" hsw-stroke-originalwidth="2" />\n </g>',
    background: '\n <rect id="background" fill="#FFFFFF" width="100" height="20" x="-50" y="-10"/>',
    swing: '\n <g id="swing">\n <rect x="77.866" y="10.12" transform="matrix(0.8662, -0.4997, 0.4997, 0.8662, -49.9075, 32.1974)" fill="#FFFFFF" stroke="#000000" stroke-miterlimit="10" width="1.966" height="21.612" hsw-stroke-originalwidth="1" />\n <rect x="20.22" y="10.121" transform="matrix(-0.8658, -0.5005, 0.5005, -0.8658, -20.9154, 39.6615)" fill="#FFFFFF" stroke="#000000" stroke-miterlimit="10" width="1.965" height="21.617" hsw-stroke-originalwidth="1" />\n <rect x="7.763" y="10.121" transform="matrix(0.8665, -0.4991, 0.4991, 0.8665, -59.2785, -2.8416)" fill="#FFFFFF" stroke="#000000" stroke-miterlimit="10" width="1.964" height="21.613" hsw-stroke-originalwidth="1" />\n <rect x="90.299" y="10.075" transform="matrix(-0.8661, -0.4999, 0.4999, -0.8661, 109.9016, 74.5988)" fill="#FFFFFF" stroke="#000000" stroke-miterlimit="10" width="1.965" height="21.615" hsw-stroke-originalwidth="1" />\n </g>',
    width: 100,
    height: 31.463
}
}, {

url: "https://jr-prod-pim-products.oss-cn-beijing.aliyuncs.com/svg/double_swinging_door12.svg",
name: "double_swinging_door2.svg",
get svg() {

    var e = a[this.name]  ||  {
    },
t = e.base,
n = e.background,
o = e.swing,
i = e.swingPath;
return {

    base: '\n <g id="base">\n <polyline fill='.concat((null  ==  t ? void 0 : t.fill)  ||  "#FFFFFF", " stroke=").concat((null  ==  t ? void 0 : t.stroke)  ||  "#000000", " stroke-width=").concat((null  ==  t ? void 0 : t.strokeWidth)  ||  "2", ' stroke-miterlimit="10" points="-49, 10 -49, 1 -45, 1 -45, 10 " hsw-stroke-originalwidth="2" />\n <polyline fill=').concat((null  ==  t ? void 0 : t.fill)  ||  "#FFFFFF", " stroke=").concat((null  ==  t ? void 0 : t.stroke)  ||  "#000000", " stroke-width=").concat((null  ==  t ? void 0 : t.strokeWidth)  ||  "2", ' stroke-miterlimit="10" points="45, 10 45, 1 49, 1 49, 10 " hsw-stroke-originalwidth="2" />\n <line id="right" fill="none" stroke=').concat((null  ==  t ? void 0 : t.stroke)  ||  "#000000", " stroke-width=").concat((null  ==  t ? void 0 : t.strokeWidth)  ||  "2", ' stroke-miterlimit="10" x1="49" y1="-10" x2="49" y2="10" hsw-stroke-originalwidth="2" />\n <line id="left" fill="none" stroke=').concat((null  ==  t ? void 0 : t.stroke)  ||  "#000000", " stroke-width=").concat((null  ==  t ? void 0 : t.strokeWidth)  ||  "2", ' stroke-miterlimit="10" x1="-49" y1="-10" x2="-49" y2="10" hsw-stroke-originalwidth="2" />\n </g>'),
    background: '\n <rect id="background" fill='.concat((null  ==  n ? void 0 : n.fill)  ||  "#FFFFFF", " stroke=").concat((null  ==  n ? void 0 : n.stroke)  ||  "none", " stroke-width=").concat((null  ==  n ? void 0 : n.strokeWidth)  ||  "0", ' width="100" height="20" x="-50" y="-10"/>'),
    swing: '\n <g id="swing">\n <polyline fill='.concat((null  ==  o ? void 0 : o.fill)  ||  "#FFFFFF", " stroke=").concat((null  ==  o ? void 0 : o.stroke)  ||  "#000000", ' stroke-miterlimit="10" points="-45, 10 -45, 54 -49, 54 -49, 10 " hsw-stroke-originalwidth="2" />\n <polyline fill=').concat((null  ==  o ? void 0 : o.fill)  ||  "#FFFFFF", " stroke=").concat((null  ==  o ? void 0 : o.stroke)  ||  "#000000", ' stroke-miterlimit="10" points="49, 10 49, 54 45, 54 45, 10 " hsw-stroke-originalwidth="2" />\n <path fill=').concat((null  ==  i ? void 0 : i.fill)  ||  "#FFFFFF", " fill-opacity=").concat((null  ==  i ? void 0 : i.fillOpacity)  ||  "0.2", " stroke=").concat((null  ==  i ? void 0 : i.stroke)  ||  "#000000", ' stroke-miterlimit="10" d="M43.917, 54.5c-22.847, 0.066, -41.521, -19.785, -43.5, -44.551L45, 10" hsw-stroke-originalwidth="1" />\n <path fill=').concat((null  ==  i ? void 0 : i.fill)  ||  "#FFFFFF", " fill-opacity=").concat((null  ==  i ? void 0 : i.fillOpacity)  ||  "0.2", " stroke=").concat((null  ==  i ? void 0 : i.stroke)  ||  "#000000", ' stroke-miterlimit="10" d="M-0.5, 9.947C-2.479, 34.713, -21.153, 54.564, -44, 54.498L-43.917, 10" hsw-stroke-originalwidth="1" />\n </g>'),
    width: 100,
    height: 65
}
}
}, {

url: "https://jr-prod-pim-products.oss-cn-beijing.aliyuncs.com/svg/door_window.svg",
name: "door_window.svg",
svg: {

    base: '\n <g id="base">\n <line fill="none" stroke="#000000" stroke-width="1" stroke-miterlimit="10" x1="-43.5" y1="0" x2="-43.5" y2="10"/>\n <line fill="none" stroke="#000000" stroke-width="1" stroke-miterlimit="10" x1="-44" y1="0.5" x2="-46" y2="0.5"/>\n <line fill="none" stroke="#000000" stroke-width="1" stroke-miterlimit="10" x1="-46" y1="-9.75" x2="-10" y2="-9.75"/>\n <line fill="none" stroke="#000000" stroke-width="1" stroke-miterlimit="10" x1="-10" y1="2.917" x2="50" y2="2.917"/>\n <line fill="none" stroke="#000000" stroke-width="1" stroke-miterlimit="10" x1="-10" y1="-3.417" x2="50" y2="-3.417"/>\n <path fill="#000000" d="M-9-9h58V9H-9V-9 M-10-10v20h60v-20H-10L-10-10z"/>\n <path fill="#000000" d="M-49-9h2V9h-2V-9 M-50-10v20h4v-20H-50L-50-10z"/>\n </g>',
    background: '\n <rect id="background" x="-50" y="-10" fill="#FFFFFF" width="100" height="20"/>',
    swing: '\n <g id="swing">\n <path fill="#FFFFFF" fill-opacity=\'0.2\' stroke="#000000" stroke-width="1" stroke-miterlimit="10" d="\n M-42.999, 43.246c18.376, 0, 33.246-14.869, 33.246-33.246L-43.5, 9.5"/>\n <polyline fill="#FFFFFF" stroke="#000000" stroke-width="1" stroke-miterlimit="10" points="-43.5, 10 -43.5, 43.496 -46.5, 43.496 -46.5, 10 " hsw-stroke-originalwidth="2" />\n </g>',
    width: 100,
    height: 53.496
}
}, {

url: "https://jr-prod-pim-products.oss-cn-beijing.aliyuncs.com/svg/single_window.svg",
name: "single_window.svg",
get svg() {

    var e = a[this.name]  ||  {
    },
t = e.base,
n = e.background;
return {

    base: '\n <g id="base">\n <g>\n <rect id="top_x5F_right_x5F_bottom_x5F_left" x="-49.5" y="-9.5" fill='.concat((null  ==  t ? void 0 : t.fill)  ||  "#FFFFFF", " stroke=").concat((null  ==  t ? void 0 : t.stroke)  ||  "#000000", ' stroke-miterlimit="10" width="99" height="19" hsw-stroke-originalwidth="1" />\n </g>\n <g id="upper_line">\n <line fill="none" stroke=').concat((null  ==  t ? void 0 : t.stroke)  ||  "#000000", " stroke-width=").concat((null  ==  t ? void 0 : t.strokeWidth)  ||  "0.5", ' stroke-miterlimit="10" x1="-49" y1="-3.25" x2="49" y2="-3.25" hsw-stroke-originalwidth="0.5" />\n </g>\n <g id="lower_line">\n <line fill="none" stroke=').concat((null  ==  t ? void 0 : t.stroke)  ||  "#000000", " stroke-width=").concat((null  ==  t ? void 0 : t.strokeWidth)  ||  "0.5", ' stroke-miterlimit="10" x1="-49" y1="2.75" x2="49" y2="2.75" hsw-stroke-originalwidth="0.5" />\n </g>\n </g>'),
    background: '\n <rect id="background" x="-50" y="-10" fill='.concat((null  ==  n ? void 0 : n.fill)  ||  "#FFFFFF", ' width="100" height="20"/>'),
    width: 100,
    height: 20
}
}
}, {

url: "https://jr-prod-pim-products.oss-cn-beijing.aliyuncs.com/svg/bay_window.svg",
name: "bay_window.svg",
svg: {

    base: '\n <g id="base">\n <line id="left" fill="none" stroke="#000000" stroke-width="2" stroke-miterlimit="10" x1="-49" y1="-10" x2="-49" y2="10" hsw-stroke-originalwidth="2" />\n <line id="right" fill="none" stroke="#000000" stroke-width="2" stroke-miterlimit="10" x1="49" y1="-10" x2="49" y2="10" hsw-stroke-originalwidth="2" />\n <line id="bottom" fill="none" stroke="#000000" stroke-width="0.5" stroke-miterlimit="10" x1="50" y1="-9.75" x2="-50" y2="-9.75" hsw-stroke-originalwidth="0.5" />\n </g>',
    background: '\n <rect id="background" x="-50" y="-10" fill="#FFFFFF" width="100" height="20"/>',
    swing: '\n <g id="swing">\n <rect x="-59.5" y="10" fill="#FFFFFF" width="119" height="47.562"/>\n <polyline fill="none" stroke="#000000" stroke-miterlimit="10" points="48.5, 10 48.5, 46 -48.5, 46 -48.5, 10 " hsw-stroke-originalwidth="1" />\n <polyline fill="none" stroke="#000000" stroke-miterlimit="10" points="59, 10 59, 57 -59, 57 -59, 10 " hsw-stroke-originalwidth="1" />\n <polyline fill="none" stroke="#000000" stroke-width="0.5" stroke-miterlimit="10" points="55.5, 10 55.5, 53 -55.5, 53 -55.5, 10 " hsw-stroke-originalwidth="0.5" />\n <polyline fill="none" stroke="#000000" stroke-width="0.5" stroke-miterlimit="10" points="52.083, 10 52.083, 50 -51.917, 50 -51.917, 10 " hsw-stroke-originalwidth="0.5" />\n </g>',
    width: 119,
    height: 67.55
}
}, {

url: "",
name: "bay_window_transparent.svg",
svg: {

    swing: '\n <g id="swing">\n <path d="M-48.5, 10 L-48.5, 46 L48.5, 46 L48.5, 10 L59, 10 L59, 57 L-59, 57 L-59, 10 Z" fill="#FFFFFF"/>\n <polyline fill="none" stroke="#000000" stroke-width="0.5" stroke-miterlimit="10" points="55.5, 10 55.5, 53 -55.5, 53 -55.5, 10 " hsw-stroke-originalwidth="0.5" />\n <polyline fill="none" stroke="#000000" stroke-width="0.5" stroke-miterlimit="10" points="52.083, 10 52.083, 50 -51.917, 50 -51.917, 10 " hsw-stroke-originalwidth="0.5" />\n </g>',
    width: 119,
    height: 67.55
}
}, {

url: "https://jr-prod-pim-products.oss-cn-beijing.aliyuncs.com/svg/sliding_triple_door.svg",
name: "sliding_triple_door.svg",
svg: {

    base: '\n <g id="base">\n <line id="left" fill="none" stroke="#000000" stroke-width="2" stroke-miterlimit="10" x1="-49" y1="-10" x2="-49" y2="10" hsw-stroke-originalwidth="2" vector-effect="non-scaling-stroke"/>\n <line id="right" fill="none" stroke="#000000" stroke-width="2" stroke-miterlimit="10" x1="49" y1="-10" x2="49" y2="10" hsw-stroke-originalwidth="2" vector-effect="non-scaling-stroke"/>\n <g id="doors">\n <rect id="door3" x="-47.803" y="-5" fill="#FFFFFF" stroke="#000000" stroke-miterlimit="10" width="34.909" height="3.315" hsw-stroke-originalwidth="1" vector-effect="non-scaling-stroke"/>\n <rect id="door2" x="-16.651" y="-1.702" fill="#FFFFFF" stroke="#000000" stroke-miterlimit="10" width="33.939" height="3.315" hsw-stroke-originalwidth="1" vector-effect="non-scaling-stroke"/>\n <rect id="door1_3_" x="13.288" y="1.685" fill="#FFFFFF" stroke="#000000" stroke-miterlimit="10" width="34.909" height="3.315" hsw-stroke-originalwidth="1" vector-effect="non-scaling-stroke"/>\n </g>\n </g>',
    background: '\n <rect id="background" fill="#FFFFFF" width="100" height="20" x="-50" y="-10"/>',
    width: 100,
    height: 20
}
}, {

url: "https://jr-prod-pim-products.oss-cn-beijing.aliyuncs.com/svg/sliding_quad_door.svg",
name: "sliding_quad_door.svg",
svg: {

    base: '\n <g id="base">\n <rect x="-49" y="-10" width="98" height="20" fill="#FFFFFF" stroke="#000000" stroke-width="0.5" stroke-miterlimit="10" hsw-stroke-originalwidth="0.5" />\n <g id="doors">\n <rect id="door4" x="22.5" y="-3.35" fill="#FFFFFF" stroke="#000000" stroke-miterlimit="10" width="25" height="3.35" hsw-stroke-originalwidth="1" />\n <rect id="door3" x="7.5" y="0" fill="#FFFFFF" stroke="#000000" stroke-miterlimit="10" width="25" height="3.35" hsw-stroke-originalwidth="1" />\n <rect id="door2" x="-47.5" y="-3.35" fill="#FFFFFF" stroke="#000000" stroke-miterlimit="10" width="25" height="3.35" hsw-stroke-originalwidth="1" />\n <rect id="door1" x="-32.5" y="0" fill="#FFFFFF" stroke="#000000" stroke-miterlimit="10" width="25" height="3.35" hsw-stroke-originalwidth="1" />\n </g>\n </g>',
    background: '\n <rect id="background" x="-50" y="-10" fill="#FFFFFF" width="100" height="20"/>',
    width: 100,
    height: 20
}
}, {

url: "HSCore.Model.Hole",
name: "HSCore.Model.Hole",
svg: {

    background: '<rect id="background" fill="#FFFFFF" width="100" height="20" x="-50" y="-10"/>',
    width: 100,
    height: 20
}
}];
this._openings.clear(), o.forEach((function(e) {

    n._openings.set(e.url, e.svg), n._openingsByName.set(e.name, e.svg)
}))
}
}, {

key: "lookupSvg",
value: function(e) {

    return this._openings.get(e)
}
}, {

key: "lookupSvgByName",
value: function(e) {

    return this._openingsByName.get(e)
}
}], [{

key: "get",
value: function() {

    return e.me  ||  (e.me = new e), e.me
}
}])
}();
h.Constants = {

    m1: "m1",
    m2: "m2",
    m3: "m3",
    m4: "m4",
    m5: "m5",
    m6: "m6",
    logo1: "logo1",
    logo2: "logo2",
    compass: "compass"
},
h.FrameSvg = {

    defs: '\n<polygon id="path-1" points="0 0.0485695731 15.1457682 0.0485695731 15.1457682 14.1916055 0 14.1916055"/>\n<path d="M0.0293518667, 7.56239606 C0.0293518667, 11.6994791 3.37865509, 15.0532318 7.51024937, 15.0532318 L7.51024937, 15.0532318 C11.6419713, 15.0532318 14.9912745, 11.6994791 14.9912745, 7.56239606 L14.9912745, 7.56239606 C14.9912745, 3.42531305 11.6419713, 0.0714325684 7.51024937, 0.0714325684 L7.51024937, 0.0714325684 C3.37865509, 0.0714325684 0.0293518667, 3.42531305 0.0293518667, 7.56239606 L0.0293518667, 7.56239606 Z" id="path-3"/>\n<path d="M0.0293518667, 7.56239606 C0.0293518667, 11.6994791 3.37865509, 15.0532318 7.51024937, 15.0532318 L7.51024937, 15.0532318 C11.6419713, 15.0532318 14.9912745, 11.6994791 14.9912745, 7.56239606 L14.9912745, 7.56239606 C14.9912745, 3.42531305 11.6419713, 0.0714325684 7.51024937, 0.0714325684 L7.51024937, 0.0714325684 C3.37865509, 0.0714325684 0.0293518667, 3.42531305 0.0293518667, 7.56239606" id="path-5"/>\n<path d="M0.0293518667, 7.56239606 C0.0293518667, 11.6994791 3.37865509, 15.0532318 7.51024937, 15.0532318 L7.51024937, 15.0532318 C11.6419713, 15.0532318 14.9912745, 11.6994791 14.9912745, 7.56239606 L14.9912745, 7.56239606 C14.9912745, 3.42531305 11.6419713, 0.0714325684 7.51024937, 0.0714325684 L7.51024937, 0.0714325684 C3.37865509, 0.0714325684 0.0293518667, 3.42531305 0.0293518667, 7.56239606" id="path-7"/>\n<path d="M0.0293518667, 7.56239606 C0.0293518667, 11.6994791 3.37865509, 15.0532318 7.51024937, 15.0532318 L7.51024937, 15.0532318 C11.6419713, 15.0532318 14.9912745, 11.6994791 14.9912745, 7.56239606 L14.9912745, 7.56239606 C14.9912745, 3.42531305 11.6419713, 0.0714325684 7.51024937, 0.0714325684 L7.51024937, 0.0714325684 C3.37865509, 0.0714325684 0.0293518667, 3.42531305 0.0293518667, 7.56239606" id="path-9"/>\n<path d="M0.0293518667, 7.56239606 C0.0293518667, 11.6994791 3.37865509, 15.0532318 7.51024937, 15.0532318 L7.51024937, 15.0532318 C11.6419713, 15.0532318 14.9912745, 11.6994791 14.9912745, 7.56239606 L14.9912745, 7.56239606 C14.9912745, 3.42531305 11.6419713, 0.0714325684 7.51024937, 0.0714325684 L7.51024937, 0.0714325684 C3.37865509, 0.0714325684 0.0293518667, 3.42531305 0.0293518667, 7.56239606" id="path-11"/>\n<path d="M0.0293518667, 7.56239606 C0.0293518667, 11.6994791 3.37865509, 15.0532318 7.51024937, 15.0532318 L7.51024937, 15.0532318 C11.6419713, 15.0532318 14.9912745, 11.6994791 14.9912745, 7.56239606 L14.9912745, 7.56239606 C14.9912745, 3.42531305 11.6419713, 0.0714325684 7.51024937, 0.0714325684 L7.51024937, 0.0714325684 C3.37865509, 0.0714325684 0.0293518667, 3.42531305 0.0293518667, 7.56239606" id="path-13"/>\n<path d="M0.0293518667, 7.56239606 C0.0293518667, 11.6994791 3.37865509, 15.0532318 7.51024937, 15.0532318 L7.51024937, 15.0532318 C11.6419713, 15.0532318 14.9912745, 11.6994791 14.9912745, 7.56239606 L14.9912745, 7.56239606 C14.9912745, 3.42531305 11.6419713, 0.0714325684 7.51024937, 0.0714325684 L7.51024937, 0.0714325684 C3.37865509, 0.0714325684 0.0293518667, 3.42531305 0.0293518667, 7.56239606" id="path-15"/>\n<path d="M0.0293518667, 7.56239606 C0.0293518667, 11.6994791 3.37865509, 15.0532318 7.51024937, 15.0532318 L7.51024937, 15.0532318 C11.6419713, 15.0532318 14.9912745, 11.6994791 14.9912745, 7.56239606 L14.9912745, 7.56239606 C14.9912745, 3.42531305 11.6419713, 0.0714325684 7.51024937, 0.0714325684 L7.51024937, 0.0714325684 C3.37865509, 0.0714325684 0.0293518667, 3.42531305 0.0293518667, 7.56239606" id="path-17"/>\n<path d="M0.0293518667, 7.56239606 C0.0293518667, 11.6994791 3.37865509, 15.0532318 7.51024937, 15.0532318 L7.51024937, 15.0532318 C11.6419713, 15.0532318 14.9912745, 11.6994791 14.9912745, 7.56239606 L14.9912745, 7.56239606 C14.9912745, 3.42531305 11.6419713, 0.0714325684 7.51024937, 0.0714325684 L7.51024937, 0.0714325684 C3.37865509, 0.0714325684 0.0293518667, 3.42531305 0.0293518667, 7.56239606" id="path-19"/>\n<path d="M0.0293518667, 7.56239606 C0.0293518667, 11.6994791 3.37865509, 15.0532318 7.51024937, 15.0532318 L7.51024937, 15.0532318 C11.6419713, 15.0532318 14.9912745, 11.6994791 14.9912745, 7.56239606 L14.9912745, 7.56239606 C14.9912745, 3.42531305 11.6419713, 0.0714325684 7.51024937, 0.0714325684 L7.51024937, 0.0714325684 C3.37865509, 0.0714325684 0.0293518667, 3.42531305 0.0293518667, 7.56239606" id="path-21"/>\n<path d="M0.0293518667, 7.56239606 C0.0293518667, 11.6994791 3.37865509, 15.0532318 7.51024937, 15.0532318 L7.51024937, 15.0532318 C11.6419713, 15.0532318 14.9912745, 11.6994791 14.9912745, 7.56239606 L14.9912745, 7.56239606 C14.9912745, 3.42531305 11.6419713, 0.0714325684 7.51024937, 0.0714325684 L7.51024937, 0.0714325684 C3.37865509, 0.0714325684 0.0293518667, 3.42531305 0.0293518667, 7.56239606" id="path-23"/>\n<path d="M0.0293518667, 7.56239606 C0.0293518667, 11.6994791 3.37865509, 15.0532318 7.51024937, 15.0532318 L7.51024937, 15.0532318 C11.6419713, 15.0532318 14.9912745, 11.6994791 14.9912745, 7.56239606 L14.9912745, 7.56239606 C14.9912745, 3.42531305 11.6419713, 0.0714325684 7.51024937, 0.0714325684 L7.51024937, 0.0714325684 C3.37865509, 0.0714325684 0.0293518667, 3.42531305 0.0293518667, 7.56239606" id="path-25"/>\n<path d="M0.0293518667, 7.56239606 C0.0293518667, 11.6994791 3.37865509, 15.0532318 7.51024937, 15.0532318 L7.51024937, 15.0532318 C11.6419713, 15.0532318 14.9912745, 11.6994791 14.9912745, 7.56239606 L14.9912745, 7.56239606 C14.9912745, 3.42531305 11.6419713, 0.0714325684 7.51024937, 0.0714325684 L7.51024937, 0.0714325684 C3.37865509, 0.0714325684 0.0293518667, 3.42531305 0.0293518667, 7.56239606" id="path-27"/>\n<path d="M0.0293518667, 7.56239606 C0.0293518667, 11.6994791 3.37865509, 15.0532318 7.51024937, 15.0532318 L7.51024937, 15.0532318 C11.6419713, 15.0532318 14.9912745, 11.6994791 14.9912745, 7.56239606 L14.9912745, 7.56239606 C14.9912745, 3.42531305 11.6419713, 0.0714325684 7.51024937, 0.0714325684 L7.51024937, 0.0714325684 C3.37865509, 0.0714325684 0.0293518667, 3.42531305 0.0293518667, 7.56239606" id="path-29"/>\n<path d="M0.0293518667, 7.56239606 C0.0293518667, 11.6994791 3.37865509, 15.0532318 7.51024937, 15.0532318 L7.51024937, 15.0532318 C11.6419713, 15.0532318 14.9912745, 11.6994791 14.9912745, 7.56239606 L14.9912745, 7.56239606 C14.9912745, 3.42531305 11.6419713, 0.0714325684 7.51024937, 0.0714325684 L7.51024937, 0.0714325684 C3.37865509, 0.0714325684 0.0293518667, 3.42531305 0.0293518667, 7.56239606" id="path-31"/>\n<path d="M0.0293518667, 7.56239606 C0.0293518667, 11.6994791 3.37865509, 15.0532318 7.51024937, 15.0532318 L7.51024937, 15.0532318 C11.6419713, 15.0532318 14.9912745, 11.6994791 14.9912745, 7.56239606 L14.9912745, 7.56239606 C14.9912745, 3.42531305 11.6419713, 0.0714325684 7.51024937, 0.0714325684 L7.51024937, 0.0714325684 C3.37865509, 0.0714325684 0.0293518667, 3.42531305 0.0293518667, 7.56239606" id="path-33"/>\n<path d="M0.0293518667, 7.56239606 C0.0293518667, 11.6994791 3.37865509, 15.0532318 7.51024937, 15.0532318 L7.51024937, 15.0532318 C11.6419713, 15.0532318 14.9912745, 11.6994791 14.9912745, 7.56239606 L14.9912745, 7.56239606 C14.9912745, 3.42531305 11.6419713, 0.0714325684 7.51024937, 0.0714325684 L7.51024937, 0.0714325684 C3.37865509, 0.0714325684 0.0293518667, 3.42531305 0.0293518667, 7.56239606" id="path-35"/>\n<path d="M0.0293518667, 7.56239606 C0.0293518667, 11.6994791 3.37865509, 15.0532318 7.51024937, 15.0532318 L7.51024937, 15.0532318 C11.6419713, 15.0532318 14.9912745, 11.6994791 14.9912745, 7.56239606 L14.9912745, 7.56239606 C14.9912745, 3.42531305 11.6419713, 0.0714325684 7.51024937, 0.0714325684 L7.51024937, 0.0714325684 C3.37865509, 0.0714325684 0.0293518667, 3.42531305 0.0293518667, 7.56239606" id="path-37"/>\n',
    data: '\n<g id="转曲" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">\n<g id="编组-4" transform="translate(10.000000, 10.000000)">\n <g id="编组-3">\n <g id="编组-2">\n <rect id="矩形" stroke="#19191E" stroke-width="0.5" fill="#FFFFFF" x="0.25" y="0.25" width="399.5" height="276.360172"/>\n <line x1="321.287976" y1="28.8512536" x2="399.487976" y2="28.8512536" id="直线-2" stroke="#19191E" stroke-width="0.5" stroke-linecap="square"/>\n <line x1="321.334524" y1="56.3974424" x2="399.534524" y2="56.3974424" id="直线-2备份" stroke="#19191E" stroke-width="0.5" stroke-linecap="square"/>\n <line x1="321.334524" y1="84.3631163" x2="399.534524" y2="84.3631163" id="直线-2备份-2" stroke="#19191E" stroke-width="0.5" stroke-linecap="square"/>\n <line x1="321.334524" y1="112.32879" x2="399.534524" y2="112.32879" id="直线-2备份-3" stroke="#19191E" stroke-width="0.5" stroke-linecap="square"/>\n <line x1="321.334524" y1="220.462729" x2="399.534524" y2="220.462729" id="直线-2备份-5" stroke="#19191E" stroke-width="0.5" stroke-linecap="square"/>\n <line x1="321.334524" y1="248.428403" x2="399.534524" y2="248.428403" id="直线-2备份-6" stroke="#19191E" stroke-width="0.5" stroke-linecap="square"/>\n <path d="M329.035362, 36.6341006 L329.035362, 34.6960794 L330.496724, 34.6960794 L330.496724, 36.6341006 L330.946374, 36.6341006 L330.946374, 34.265408 L329.919999, 34.265408 C329.949324, 34.1332702 329.978649, 33.9962384 330.003087, 33.8494186 L331.141874, 33.8494186 L331.141874, 33.3991713 L328.404874, 33.3991713 L328.404874, 33.8494186 L329.548549, 33.8494186 C329.528999, 33.9913444 329.499674, 34.1283762 329.460574, 34.265408 L328.590599, 34.265408 L328.590599, 36.6341006 L329.035362, 36.6341006 Z M326.787112, 36.9424222 C327.344287, 36.7907084 327.837924, 36.6243126 328.268024, 36.4481289 L328.268024, 35.9831996 C328.092074, 36.0517155 327.911237, 36.1202314 327.720624, 36.1838533 L327.720624, 34.1185883 L328.248474, 34.1185883 L328.248474, 33.6683409 L326.708912, 33.6683409 L326.708912, 34.1185883 L327.251424, 34.1185883 L327.251424, 36.3257791 C327.055924, 36.379613 326.855537, 36.4334469 326.650262, 36.4823868 L326.787112, 36.9424222 Z M328.282687, 37.764613 C328.869187, 37.5982172 329.289512, 37.3730936 329.548549, 37.079454 C329.812474, 36.7564504 329.959099, 36.3257791 329.983537, 35.7972278 L329.983537, 34.9407791 L329.519224, 34.9407791 L329.519224, 35.7972278 C329.499674, 36.1985353 329.387262, 36.5264328 329.191762, 36.7809204 C328.986487, 37.0158321 328.595487, 37.2115918 328.028537, 37.3681996 L328.282687, 37.764613 Z M330.863287, 37.774401 L331.195637, 37.4416095 C330.931712, 37.1675459 330.609137, 36.8885883 330.218137, 36.6047367 L329.910224, 36.9032702 C330.320774, 37.2164858 330.638462, 37.5052314 330.863287, 37.774401 Z M332.559249, 37.749931 L332.559249, 37.4513974 L335.022549, 37.4513974 L335.022549, 37.740143 L335.491749, 37.740143 L335.491749, 33.4285353 L332.085162, 33.4285353 L332.085162, 37.749931 L332.559249, 37.749931 Z M335.022549, 34.5835176 L332.559249, 34.5835176 L332.559249, 33.8787826 L335.022549, 33.8787826 L335.022549, 34.5835176 Z M335.022549, 35.7678639 L332.559249, 35.7678639 L332.559249, 35.014189 L335.022549, 35.014189 L335.022549, 35.7678639 Z M335.022549, 37.0011501 L332.559249, 37.0011501 L332.559249, 36.1887473 L335.022549, 36.1887473 L335.022549, 37.0011501 Z M338.023474, 37.730355 L338.023474, 37.4709734 L340.090887, 37.4709734 L340.090887, 37.730355 L340.560087, 37.730355 L340.560087, 35.6014681 L338.688174, 35.6014681 C339.514162, 35.1903727 340.085999, 34.6716095 340.403687, 34.0500724 L340.403687, 33.6389769 L338.570874, 33.6389769 C338.653962, 33.5215211 338.727274, 33.3991713 338.795699, 33.2719275 L338.287399, 33.2131996 C337.994149, 33.7172808 337.436974, 34.1430582 336.610987, 34.4954257 L336.923787, 34.8967331 C337.432087, 34.6520335 337.847524, 34.3779699 338.179874, 34.0745423 L339.870949, 34.0745423 C339.655899, 34.4269098 339.328437, 34.7401254 338.883674, 35.009295 C338.683287, 34.8380052 338.414474, 34.6471395 338.072349, 34.4366978 L337.671574, 34.6862914 C338.003924, 34.8771572 338.277624, 35.0582349 338.482899, 35.2246307 C337.935499, 35.4791183 337.256137, 35.679772 336.439924, 35.8363798 L336.684299, 36.2866271 C336.992212, 36.2132172 337.285462, 36.1349133 337.559162, 36.0517155 L337.559162, 37.730355 L338.023474, 37.730355 Z M340.090887, 37.0207261 L338.023474, 37.0207261 L338.023474, 36.0321395 L340.090887, 36.0321395 L340.090887, 37.0207261 Z M345.467137, 35.1463268 C345.555112, 34.8233232 345.628424, 34.4954257 345.682187, 34.1724222 L345.682187, 33.8738886 L344.098637, 33.8738886 C344.157287, 33.6879169 344.211049, 33.4872632 344.250149, 33.2768215 L343.795612, 33.2229875 C343.683199, 33.8298427 343.468149, 34.3388179 343.145574, 34.7597013 L343.433937, 35.1267508 C343.629437, 34.8820512 343.790724, 34.6128815 343.927574, 34.319242 L345.217874, 34.319242 C345.159224, 34.5786236 345.095687, 34.8086413 345.017487, 35.014189 L345.467137, 35.1463268 Z M342.505312, 37.725461 L342.505312, 35.6161501 C342.622612, 35.7727579 342.764349, 35.9783056 342.930524, 36.2327932 L343.194449, 35.8412738 C342.959849, 35.6014681 342.730137, 35.3861324 342.505312, 35.1903727 L342.505312, 34.975037 L343.042937, 34.975037 L343.042937, 34.5296837 L342.505312, 34.5296837 L342.505312, 33.8689946 C342.739912, 33.8249487 342.959849, 33.7760087 343.170012, 33.7172808 L343.008724, 33.2768215 C342.539524, 33.4236413 342.001899, 33.5215211 341.395849, 33.570461 L341.488712, 34.0060264 C341.684212, 33.9864504 341.874824, 33.9668745 342.060549, 33.9424045 L342.060549, 34.5296837 L341.386074, 34.5296837 L341.386074, 34.975037 L342.001899, 34.975037 C341.845499, 35.4693303 341.601124, 35.9097897 341.258999, 36.3013091 L341.464274, 36.8200724 C341.708649, 36.4725989 341.904149, 36.0859734 342.060549, 35.66509 L342.060549, 37.725461 L342.505312, 37.725461 Z M344.176837, 37.7205671 C344.489637, 37.7205671 344.650924, 37.5590653 344.650924, 37.2409557 L344.650924, 34.6911854 L344.181724, 34.6911854 L344.181724, 37.1234999 C344.181724, 37.2409557 344.123074, 37.3045777 344.015549, 37.3045777 C343.888474, 37.3045777 343.751624, 37.2947897 343.609887, 37.2752137 L343.712524, 37.7205671 L344.176837, 37.7205671 Z M345.418262, 37.1871218 L345.848362, 36.9962561 C345.691962, 36.4089769 345.501349, 35.8510618 345.286299, 35.3322985 L344.870862, 35.4693303 C345.071249, 35.9685176 345.252087, 36.5411148 345.418262, 37.1871218 Z M343.350849, 37.1430759 C343.604999, 36.6732526 343.795612, 36.1104434 343.932462, 35.4644363 L343.507249, 35.3763444 C343.394837, 35.9146837 343.209112, 36.4187649 342.950074, 36.8885883 L343.350849, 37.1430759 Z" id="项目名称" fill="#000000" fill-rule="nonzero"/>\n <path d="M327.749949, 62.2995978 L328.067637, 61.9765943 C327.852587, 61.7416827 327.593549, 61.501877 327.280749, 61.2669653 L326.963062, 61.5703929 C327.300299, 61.8248805 327.564224, 62.0695802 327.749949, 62.2995978 Z M328.429312, 63.1217887 C328.942499, 62.8428311 329.201537, 62.4464176 329.201537, 61.9374424 L329.201537, 61.7906226 L330.012862, 61.7906226 L330.012862, 62.4855696 C330.012862, 62.8085731 330.183924, 62.9749689 330.530937, 62.9749689 L331.083224, 62.9749689 L331.083224, 62.5491915 L330.653124, 62.5491915 C330.530937, 62.5491915 330.472287, 62.4904636 330.472287, 62.3827957 L330.472287, 61.3550572 L328.742112, 61.3550572 L328.742112, 61.9863823 C328.742112, 62.3191738 328.531949, 62.5785554 328.121399, 62.7645272 L328.429312, 63.1217887 Z M327.354062, 65.5687851 C327.710849, 65.3387675 328.048087, 65.0744918 328.365774, 64.7808523 L328.238699, 64.291453 C328.062749, 64.4578487 327.901462, 64.6046685 327.749949, 64.7319123 L327.749949, 62.6617533 L326.655149, 62.6617533 L326.655149, 63.1071067 L327.300299, 63.1071067 L327.300299, 64.8885201 C327.300299, 64.991294 327.256312, 65.0793858 327.178112, 65.1479017 L327.354062, 65.5687851 Z M330.951262, 65.7400749 L331.200524, 65.3387675 C330.760649, 65.1821597 330.379424, 64.996188 330.066624, 64.7906402 C330.394087, 64.4774247 330.628687, 64.1054812 330.770424, 63.6699159 L330.770424, 63.2441385 L328.399987, 63.2441385 L328.399987, 63.6943858 L328.678574, 63.6943858 C328.795874, 64.0859053 329.025587, 64.4431668 329.357937, 64.7661703 C329.006037, 65.0010819 328.571049, 65.1919477 328.052974, 65.3436615 L328.312012, 65.7351809 C328.869187, 65.5687851 329.343274, 65.3485554 329.724499, 65.0744918 C330.056849, 65.3191915 330.462512, 65.5443152 330.951262, 65.7400749 Z M329.690287, 64.5067887 C329.416587, 64.262089 329.225974, 63.9929194 329.113562, 63.6943858 L330.301224, 63.6943858 C330.159487, 63.9978134 329.954212, 64.266983 329.690287, 64.5067887 Z M334.836824, 65.7204989 L334.836824, 63.0826367 L336.048924, 63.0826367 L336.048924, 62.6226014 L334.836824, 62.6226014 L334.836824, 61.1886615 L334.357849, 61.1886615 L334.357849, 62.6226014 L333.077324, 62.6226014 L333.077324, 63.0826367 L334.357849, 63.0826367 L334.357849, 65.7204989 L334.836824, 65.7204989 Z M332.676549, 62.2800219 L332.994237, 61.9570183 C332.774299, 61.7123187 332.505487, 61.472513 332.187799, 61.2327074 L331.865224, 61.5508169 C332.212237, 61.8053046 332.481049, 62.0500042 332.676549, 62.2800219 Z M332.275774, 65.5638911 C332.632562, 65.3338735 332.969799, 65.0695978 333.282599, 64.7759583 L333.160412, 64.301241 C332.989349, 64.4627427 332.828062, 64.6095625 332.671662, 64.7368063 L332.671662, 62.6519653 L331.542649, 62.6519653 L331.542649, 63.0973187 L332.226899, 63.0973187 L332.226899, 64.8983081 C332.226899, 64.996188 332.182912, 65.0793858 332.099824, 65.1479017 L332.275774, 65.5638911 Z M336.928674, 65.7156049 C337.524949, 65.2653576 337.832862, 64.5459406 337.847524, 63.567142 L337.847524, 61.1984494 L337.402762, 61.1984494 L337.402762, 63.567142 C337.392987, 64.4089088 337.119287, 65.0255519 336.581662, 65.4121774 L336.928674, 65.7156049 Z M339.709662, 65.7107109 L339.709662, 62.7841031 L340.301049, 62.7841031 L340.301049, 64.6291385 C340.301049, 64.7221243 340.261949, 64.7710643 340.183749, 64.7710643 L339.866062, 64.7465943 L339.988249, 65.1968417 L340.330374, 65.1968417 C340.604074, 65.1968417 340.745812, 65.0402339 340.745812, 64.7270183 L340.745812, 62.3485378 L339.709662, 62.3485378 L339.709662, 61.8004106 L340.858224, 61.8004106 L340.858224, 61.3599512 L338.101674, 61.3599512 L338.101674, 61.8004106 L339.260012, 61.8004106 L339.260012, 62.3485378 L338.223862, 62.3485378 L338.223862, 65.2115236 L338.668624, 65.2115236 L338.668624, 62.7841031 L339.260012, 62.7841031 L339.260012, 65.7107109 L339.709662, 65.7107109 Z M337.021537, 64.4627427 L337.021537, 61.8591385 L336.576774, 61.8591385 L336.576774, 64.4627427 L337.021537, 64.4627427 Z" id="设计师" fill="#000000" fill-rule="nonzero"/>\n <path d="M328.795874, 93.7008548 C329.313949, 93.3582753 329.675624, 92.844406 329.876012, 92.149459 C330.032412, 92.6535403 330.359874, 93.1625156 330.858399, 93.6812788 L331.176087, 93.3338053 C330.618912, 92.8150421 330.276787, 92.3060668 330.149712, 91.8068795 L331.097887, 91.8068795 L331.097887, 91.3615262 L330.022637, 91.3615262 C330.042187, 91.1559785 330.051962, 90.9406428 330.051962, 90.7155191 L330.051962, 90.6274272 L331.014799, 90.6274272 L331.014799, 90.1869679 L330.364762, 90.1869679 C330.506499, 89.9471622 330.648237, 89.6584166 330.785087, 89.3256251 L330.354987, 89.1641233 C330.227912, 89.5262788 330.076399, 89.8688583 329.900449, 90.1869679 L328.688349, 90.1869679 L328.688349, 90.6274272 L329.607199, 90.6274272 L329.607199, 90.8182929 C329.602312, 91.0042647 329.592537, 91.1853424 329.577874, 91.3615262 L328.615037, 91.3615262 L328.615037, 91.8068795 L329.509449, 91.8068795 C329.353049, 92.5116145 329.025587, 93.0156958 328.517287, 93.3289113 L328.795874, 93.7008548 Z M329.323724, 90.1771799 L329.665849, 89.9373742 C329.568099, 89.7220385 329.421474, 89.4675509 329.235749, 89.1836993 L328.878962, 89.408823 C329.064687, 89.6926746 329.216199, 89.9471622 329.323724, 90.1771799 Z M328.360887, 93.6861728 L328.360887, 92.7612081 L328.649249, 92.6731163 L328.649249, 92.2228689 C328.551499, 92.2522329 328.458637, 92.2864908 328.360887, 92.3158548 L328.360887, 89.7562965 L328.639474, 89.7562965 L328.639474, 89.3256251 L326.664924, 89.3256251 L326.664924, 89.7562965 L326.923962, 89.7562965 L326.923962, 92.6535403 L326.645374, 92.6975862 L326.757787, 93.1380456 C327.158562, 93.0597417 327.544674, 92.9765438 327.916124, 92.878664 L327.916124, 93.6861728 L328.360887, 93.6861728 Z M327.916124, 90.3729396 L327.368724, 90.3729396 L327.368724, 89.7562965 L327.916124, 89.7562965 L327.916124, 90.3729396 Z M327.916124, 91.3908901 L327.368724, 91.3908901 L327.368724, 90.793823 L327.916124, 90.793823 L327.916124, 91.3908901 Z M327.368724, 92.5703424 L327.368724, 91.8117735 L327.916124, 91.8117735 L327.916124, 92.4430986 C327.740174, 92.4871445 327.554449, 92.5311905 327.368724, 92.5703424 Z M333.614949, 93.6617028 C333.917974, 93.6617028 334.074374, 93.5002011 334.074374, 93.1869855 L334.074374, 91.9585933 C334.460487, 91.9292293 334.812387, 91.8949714 335.134962, 91.8558195 C335.247374, 92.0222152 335.350012, 92.183717 335.437987, 92.3403248 L335.809437, 92.0809431 C335.594387, 91.7285756 335.281587, 91.3125862 334.875924, 90.8427629 L334.533799, 91.0580986 C334.651099, 91.2000244 334.758624, 91.3419502 334.866149, 91.483876 C334.362737, 91.5426039 333.771349, 91.5964378 333.091987, 91.6404838 C333.663824, 91.3174802 334.338299, 90.8231869 335.115412, 90.1478159 L334.685312, 89.9373742 C334.465374, 90.1380279 334.250324, 90.3239997 334.045049, 90.4952894 C333.702924, 90.5197594 333.360799, 90.5393354 333.018674, 90.5589113 C333.292374, 90.3631516 333.556299, 90.118452 333.810449, 89.8248124 C334.514249, 89.7758725 335.130074, 89.6975686 335.648149, 89.5850067 L335.418437, 89.1983813 C334.455599, 89.384353 333.272824, 89.4822329 331.874999, 89.4822329 L332.011849, 89.8835403 C332.441949, 89.8835403 332.847612, 89.8737523 333.233724, 89.8590703 C332.960024, 90.1624979 332.725424, 90.3631516 332.529924, 90.4610315 C332.432174, 90.5050774 332.329537, 90.5344414 332.217124, 90.5442293 L332.314874, 90.9553248 C332.754749, 90.9308548 333.175074, 90.9014908 333.566074, 90.8721269 C333.135974, 91.1902364 332.740087, 91.4251481 332.378412, 91.5817558 C332.261112, 91.6209078 332.124262, 91.6502717 331.977637, 91.6649537 L332.104712, 92.0711551 C332.642337, 92.0466852 333.140862, 92.0222152 333.610062, 91.9928513 L333.610062, 93.0744237 C333.610062, 93.1820915 333.556299, 93.2359255 333.453662, 93.2359255 C333.297262, 93.2359255 333.131087, 93.2261375 332.955137, 93.2065615 L333.062662, 93.6617028 L333.614949, 93.6617028 Z M335.623712, 93.573611 L335.956062, 93.2408195 C335.628599, 92.888452 335.222937, 92.5360845 334.734187, 92.183717 L334.426274, 92.4871445 C334.939462, 92.87377 335.340237, 93.2359255 335.623712, 93.573611 Z M331.884774, 93.554035 C332.373524, 93.2555014 332.779187, 92.9080279 333.111537, 92.5116145 L332.784074, 92.2179749 C332.461499, 92.5801304 332.060724, 92.8982399 331.591524, 93.1723036 L331.884774, 93.554035 Z M336.855362, 93.7008548 C337.285462, 93.3484873 337.622699, 92.9618619 337.862187, 92.5409785 C338.038137, 92.2277629 338.155437, 91.8802894 338.223862, 91.503452 L339.822074, 91.503452 C339.812299, 92.178823 339.797637, 92.6046004 339.768312, 92.7709961 C339.709662, 93.0646357 339.577699, 93.2114555 339.372424, 93.2212435 C339.196474, 93.2212435 338.976537, 93.2114555 338.717499, 93.2016675 L338.854349, 93.6225509 C339.069399, 93.6372329 339.260012, 93.6470209 339.416412, 93.6470209 C339.802524, 93.6372329 340.046899, 93.4365792 340.154424, 93.0450597 C340.232624, 92.7758901 340.276612, 92.1152011 340.291274, 91.0629926 L338.277624, 91.0629926 L338.316724, 90.2946357 L340.858224, 90.2946357 L340.858224, 89.8443884 L339.044962, 89.8443884 C338.937437, 89.5703248 338.815249, 89.3354131 338.683287, 89.1347594 L338.243412, 89.2962611 C338.370487, 89.4724449 338.478012, 89.6535226 338.570874, 89.8443884 L336.513237, 89.8443884 L336.513237, 90.2946357 L337.857299, 90.2946357 C337.847524, 90.4414555 337.837749, 90.6518972 337.827974, 90.9210668 C337.803537, 91.3811021 337.710674, 91.7970915 337.544499, 92.169035 C337.378324, 92.5409785 337.036199, 92.9422859 336.518124, 93.3778513 L336.855362, 93.7008548 Z M345.149449, 93.6714908 C345.428037, 93.6665968 345.638199, 93.2995474 345.784824, 92.5752364 L345.364499, 92.3599007 C345.276524, 92.878664 345.193437, 93.1429396 345.120124, 93.1478336 C344.983274, 93.1478336 344.812212, 92.87377 344.606937, 92.3305368 C344.440762, 91.8215615 344.328349, 91.1902364 344.269699, 90.4463495 L345.711512, 90.4463495 L345.711512, 89.9961021 L345.056587, 89.9961021 L345.403599, 89.8248124 C345.266749, 89.5899007 345.120124, 89.379459 344.968612, 89.1836993 L344.587387, 89.364777 C344.738899, 89.5507488 344.880637, 89.7611905 345.007712, 89.9961021 L344.245262, 89.9961021 C344.230599, 89.7318265 344.225712, 89.4577629 344.225712, 89.1690173 L343.746737, 89.1690173 C343.746737, 89.4528689 343.751624, 89.7318265 343.766287, 89.9961021 L341.425174, 89.9961021 L341.425174, 90.4463495 L343.790724, 90.4463495 C343.829824, 91.0385226 343.903137, 91.5572859 344.005774, 92.0075332 C344.299024, 93.0891057 344.680249, 93.6421269 345.149449, 93.6714908 Z M341.488712, 93.3827452 C342.304924, 93.2652894 343.072262, 93.1184696 343.785837, 92.9471799 L343.785837, 92.4920385 C343.453487, 92.5801304 343.116249, 92.6584343 342.774124, 92.7269502 L342.774124, 91.5964378 L343.595224, 91.5964378 L343.595224, 91.1608725 L341.493599, 91.1608725 L341.493599, 91.5964378 L342.314699, 91.5964378 L342.314699, 92.8101481 C342.006787, 92.859088 341.693987, 92.9031339 341.381187, 92.9422859 L341.488712, 93.3827452 Z" id="联系方式" fill="#000000" fill-rule="nonzero"/>\n <path d="M327.749949, 118.230946 L328.067637, 117.907942 C327.852587, 117.67303 327.593549, 117.433225 327.280749, 117.198313 L326.963062, 117.501741 C327.300299, 117.756228 327.564224, 118.000928 327.749949, 118.230946 Z M328.429312, 119.053136 C328.942499, 118.774179 329.201537, 118.377765 329.201537, 117.86879 L329.201537, 117.72197 L330.012862, 117.72197 L330.012862, 118.416917 C330.012862, 118.739921 330.183924, 118.906317 330.530937, 118.906317 L331.083224, 118.906317 L331.083224, 118.480539 L330.653124, 118.480539 C330.530937, 118.480539 330.472287, 118.421811 330.472287, 118.314144 L330.472287, 117.286405 L328.742112, 117.286405 L328.742112, 117.91773 C328.742112, 118.250522 328.531949, 118.509903 328.121399, 118.695875 L328.429312, 119.053136 Z M327.354062, 121.500133 C327.710849, 121.270115 328.048087, 121.00584 328.365774, 120.7122 L328.238699, 120.222801 C328.062749, 120.389197 327.901462, 120.536016 327.749949, 120.66326 L327.749949, 118.593101 L326.655149, 118.593101 L326.655149, 119.038454 L327.300299, 119.038454 L327.300299, 120.819868 C327.300299, 120.922642 327.256312, 121.010734 327.178112, 121.07925 L327.354062, 121.500133 Z M330.951262, 121.671423 L331.200524, 121.270115 C330.760649, 121.113507 330.379424, 120.927536 330.066624, 120.721988 C330.394087, 120.408773 330.628687, 120.036829 330.770424, 119.601264 L330.770424, 119.175486 L328.399987, 119.175486 L328.399987, 119.625734 L328.678574, 119.625734 C328.795874, 120.017253 329.025587, 120.374515 329.357937, 120.697518 C329.006037, 120.93243 328.571049, 121.123295 328.052974, 121.275009 L328.312012, 121.666529 C328.869187, 121.500133 329.343274, 121.279903 329.724499, 121.00584 C330.056849, 121.250539 330.462512, 121.475663 330.951262, 121.671423 Z M329.690287, 120.438136 C329.416587, 120.193437 329.225974, 119.924267 329.113562, 119.625734 L330.301224, 119.625734 C330.159487, 119.929161 329.954212, 120.198331 329.690287, 120.438136 Z M334.836824, 121.651847 L334.836824, 119.013985 L336.048924, 119.013985 L336.048924, 118.553949 L334.836824, 118.553949 L334.836824, 117.120009 L334.357849, 117.120009 L334.357849, 118.553949 L333.077324, 118.553949 L333.077324, 119.013985 L334.357849, 119.013985 L334.357849, 121.651847 L334.836824, 121.651847 Z M332.676549, 118.21137 L332.994237, 117.888366 C332.774299, 117.643666 332.505487, 117.403861 332.187799, 117.164055 L331.865224, 117.482165 C332.212237, 117.736652 332.481049, 117.981352 332.676549, 118.21137 Z M332.275774, 121.495239 C332.632562, 121.265221 332.969799, 121.000946 333.282599, 120.707306 L333.160412, 120.232589 C332.989349, 120.394091 332.828062, 120.54091 332.671662, 120.668154 L332.671662, 118.583313 L331.542649, 118.583313 L331.542649, 119.028666 L332.226899, 119.028666 L332.226899, 120.829656 C332.226899, 120.927536 332.182912, 121.010734 332.099824, 121.07925 L332.275774, 121.495239 Z M338.033249, 121.646953 C338.712612, 121.255433 339.084062, 120.629002 339.152487, 119.767659 L339.538599, 119.767659 L339.538599, 121.089038 C339.538599, 121.402253 339.685224, 121.563755 339.983362, 121.563755 L340.433012, 121.563755 C340.599187, 121.563755 340.721374, 121.519709 340.804462, 121.431617 C340.887549, 121.338631 340.946199, 121.049886 340.980412, 120.570274 L340.564974, 120.44303 C340.555199, 120.780716 340.530762, 120.98137 340.491662, 121.049886 C340.462337, 121.113507 340.413462, 121.147765 340.354812, 121.147765 L340.110437, 121.147765 C340.022462, 121.147765 339.978474, 121.093932 339.978474, 120.996052 L339.978474, 119.767659 L340.628512, 119.767659 L340.628512, 118.13796 L339.978474, 118.13796 C340.154424, 117.873684 340.315712, 117.570257 340.457449, 117.237465 L340.012687, 117.080857 C339.866062, 117.457695 339.699887, 117.810062 339.504387, 118.13796 L338.130999, 118.13796 L338.130999, 119.767659 L338.732162, 119.767659 C338.668624, 120.462606 338.350937, 120.9569 337.779099, 121.250539 L338.033249, 121.646953 Z M338.771262, 118.074338 L339.162262, 117.878578 C339.005862, 117.594727 338.844574, 117.335345 338.673512, 117.100433 L338.262962, 117.296193 C338.443799, 117.526211 338.614862, 117.785592 338.771262, 118.074338 Z M337.559162, 118.206476 L337.876849, 117.883472 C337.656912, 117.643666 337.392987, 117.403861 337.080187, 117.164055 L336.752724, 117.482165 C337.099737, 117.736652 337.368549, 117.981352 337.559162, 118.206476 Z M340.198412, 119.346776 L338.565987, 119.346776 L338.565987, 118.558843 L340.198412, 118.558843 L340.198412, 119.346776 Z M337.153499, 121.495239 C337.485849, 121.270115 337.803537, 121.010734 338.096787, 120.721988 L337.974599, 120.232589 C337.823087, 120.384303 337.681349, 120.521334 337.544499, 120.643684 L337.544499, 118.583313 L336.415487, 118.583313 L336.415487, 119.028666 L337.099737, 119.028666 L337.099737, 120.800292 C337.099737, 120.90796 337.055749, 121.000946 336.977549, 121.07925 L337.153499, 121.495239 Z M343.321524, 121.681211 C343.653874, 121.250539 343.859149, 120.707306 343.927574, 120.056405 L345.105462, 120.056405 L345.105462, 120.927536 C345.105462, 121.084144 345.041924, 121.162447 344.919737, 121.162447 C344.734012, 121.162447 344.533624, 121.152659 344.318574, 121.142871 L344.445649, 121.598013 L345.071249, 121.598013 C345.408487, 121.598013 345.579549, 121.426723 345.579549, 121.093932 L345.579549, 117.257041 L343.487699, 117.257041 L343.487699, 119.62084 C343.477924, 120.315787 343.301974, 120.888384 342.954962, 121.338631 L343.321524, 121.681211 Z M341.948137, 121.206493 L341.948137, 120.839444 L343.033162, 120.839444 L343.033162, 117.364709 L341.483824, 117.364709 L341.483824, 121.206493 L341.948137, 121.206493 Z M345.105462, 118.446281 L343.956899, 118.446281 L343.956899, 117.702394 L345.105462, 117.702394 L345.105462, 118.446281 Z M342.583512, 118.842695 L341.948137, 118.842695 L341.948137, 117.81985 L342.583512, 117.81985 L342.583512, 118.842695 Z M345.105462, 119.62084 L343.956899, 119.62084 L343.956899, 118.881847 L345.105462, 118.881847 L345.105462, 119.62084 Z M342.583512, 120.384303 L341.948137, 120.384303 L341.948137, 119.292942 L342.583512, 119.292942 L342.583512, 120.384303 Z" id="设计说明" fill="#000000" fill-rule="nonzero"/>\n <path d="M327.842812, 257.722096 L327.842812, 257.374622 L330.047074, 257.374622 L330.047074, 257.717202 L330.511387, 257.717202 L330.511387, 253.390912 L327.378499, 253.390912 L327.378499, 257.722096 L327.842812, 257.722096 Z M330.047074, 255.10381 L327.842812, 255.10381 L327.842812, 253.841159 L330.047074, 253.841159 L330.047074, 255.10381 Z M330.047074, 256.919481 L327.842812, 256.919481 L327.842812, 255.558951 L330.047074, 255.558951 L330.047074, 256.919481 Z M333.922862, 256.576901 L333.922862, 256.14623 L333.644274, 256.14623 L333.644274, 254.183739 L333.898424, 254.183739 L333.898424, 253.753067 L333.644274, 253.753067 L333.644274, 253.258774 L333.194624, 253.258774 L333.194624, 253.753067 L332.349087, 253.753067 L332.349087, 253.248986 L331.899437, 253.248986 L331.899437, 253.753067 L331.635512, 253.753067 L331.635512, 254.183739 L331.899437, 254.183739 L331.899437, 256.14623 L331.581749, 256.14623 L331.581749, 256.576901 L333.922862, 256.576901 Z M333.966849, 257.77593 C334.289424, 257.345258 334.484924, 256.811813 334.553349, 256.1707 L335.384224, 256.1707 L335.384224, 257.061407 C335.384224, 257.193545 335.330462, 257.26206 335.222937, 257.26206 C335.071424, 257.26206 334.910137, 257.252272 334.734187, 257.242484 L334.861262, 257.697626 L335.369562, 257.697626 C335.687249, 257.697626 335.848537, 257.541018 335.848537, 257.227802 L335.848537, 253.381124 L334.118362, 253.381124 L334.118362, 255.720453 C334.113474, 256.356672 333.971737, 256.885223 333.698037, 257.315894 C333.580737, 257.120135 333.419449, 256.890117 333.219062, 256.635629 L332.862274, 256.865647 C333.067549, 257.154393 333.233724, 257.418668 333.355912, 257.663368 L333.634499, 257.467608 L333.966849, 257.77593 Z M335.384224, 254.570364 L334.582674, 254.570364 L334.582674, 253.821583 L335.384224, 253.821583 L335.384224, 254.570364 Z M333.194624, 254.570364 L332.349087, 254.570364 L332.349087, 254.183739 L333.194624, 254.183739 L333.194624, 254.570364 Z M333.194624, 255.358297 L332.349087, 255.358297 L332.349087, 254.976566 L333.194624, 254.976566 L333.194624, 255.358297 Z M335.384224, 255.744923 L334.582674, 255.744923 L334.582674, 254.991248 L335.384224, 254.991248 L335.384224, 255.744923 Z M333.194624, 256.14623 L332.349087, 256.14623 L332.349087, 255.764499 L333.194624, 255.764499 L333.194624, 256.14623 Z M331.909212, 257.731884 C332.143812, 257.477396 332.353974, 257.173969 332.529924, 256.826495 L332.158474, 256.645417 C331.982524, 256.963527 331.777249, 257.23759 331.542649, 257.467608 L331.909212, 257.731884 Z" id="日期" fill="#000000" fill-rule="nonzero"/>\n <path d="M327.339399, 226.575326 L327.339399, 226.002729 L330.457624, 226.002729 L330.457624, 226.575326 L330.926824, 226.575326 L330.926824, 225.58674 L329.118449, 225.58674 C329.069574, 225.449708 329.020699, 225.332252 328.971824, 225.224584 L328.458637, 225.302888 C328.517287, 225.39098 328.566162, 225.48886 328.615037, 225.58674 L326.870199, 225.58674 L326.870199, 226.575326 L327.339399, 226.575326 Z M326.811549, 228.288224 C327.681524, 228.141404 328.404874, 227.950538 328.971824, 227.710733 C329.568099, 227.98969 330.252349, 228.151192 331.024574, 228.195238 L331.127212, 227.774355 C330.521162, 227.740097 329.968874, 227.637323 329.470349, 227.461139 C329.812474, 227.265379 330.066624, 227.040256 330.242574, 226.785768 L330.242574, 226.413825 L328.492849, 226.413825 C328.551499, 226.330627 328.615037, 226.242535 328.673687, 226.154443 L328.219149, 226.056563 C327.896574, 226.506811 327.510462, 226.854284 327.060812, 227.108772 L327.358949, 227.466033 C327.559337, 227.338789 327.749949, 227.19197 327.930787, 227.035362 C328.106737, 227.187076 328.292462, 227.329001 328.497737, 227.456245 C327.999212, 227.627535 327.378499, 227.769461 326.635599, 227.877129 L326.811549, 228.288224 Z M328.986487, 227.260485 C328.727449, 227.133242 328.487962, 226.986422 328.263137, 226.810238 L329.680512, 226.810238 C329.504562, 226.976634 329.269962, 227.123454 328.986487, 227.260485 Z M327.955224, 229.79068 L327.955224, 229.604708 L329.924887, 229.604708 L329.924887, 229.79068 L330.379424, 229.79068 L330.379424, 228.200132 L327.505574, 228.200132 L327.505574, 229.79068 L327.955224, 229.79068 Z M329.924887, 229.183825 L327.955224, 229.183825 L327.955224, 228.616121 L329.924887, 228.616121 L329.924887, 229.183825 Z M331.826124, 229.800468 C332.251337, 229.174037 332.476162, 228.425256 332.505487, 227.563913 L335.643262, 227.563913 L335.643262, 225.821652 L334.093924, 225.821652 C334.015724, 225.601422 333.937524, 225.400768 333.854437, 225.21969 L333.355912, 225.297994 C333.453662, 225.459496 333.541637, 225.63568 333.619837, 225.821652 L332.050949, 225.821652 L332.050949, 227.421987 C332.046062, 228.263754 331.855449, 228.953807 331.483999, 229.487252 L331.826124, 229.800468 Z M335.174062, 227.108772 L332.510374, 227.108772 L332.510374, 226.276793 L335.174062, 226.276793 L335.174062, 227.108772 Z M336.855362, 226.707464 C337.006874, 226.511705 337.143724, 226.291475 337.265912, 226.056563 L337.588487, 226.056563 C337.666687, 226.237641 337.735112, 226.423613 337.793762, 226.619372 L338.214087, 226.467659 C338.170099, 226.340415 338.116337, 226.203383 338.047912, 226.056563 L338.658849, 226.056563 L338.658849, 225.645468 L337.441862, 225.645468 C337.476074, 225.547588 337.510287, 225.449708 337.544499, 225.34204 L337.094849, 225.24416 C336.967774, 225.674832 336.757612, 226.076139 336.454587, 226.452977 L336.855362, 226.707464 Z M339.973587, 226.668312 L340.398799, 226.506811 C340.340149, 226.369779 340.266837, 226.218065 340.173974, 226.056563 L340.863112, 226.056563 L340.863112, 225.645468 L339.489724, 225.645468 C339.523937, 225.547588 339.558149, 225.449708 339.587474, 225.34204 L339.147599, 225.24416 C339.049849, 225.606316 338.883674, 225.939107 338.658849, 226.252323 L339.049849, 226.501917 C339.147599, 226.364885 339.235574, 226.213171 339.313774, 226.056563 L339.699887, 226.056563 C339.802524, 226.252323 339.895387, 226.452977 339.973587, 226.668312 Z M339.958924, 227.935856 L339.958924, 227.593277 C340.183749, 227.696051 340.428124, 227.793931 340.687162, 227.882023 L340.911987, 227.480715 C340.120212, 227.231121 339.426187, 226.888542 338.820137, 226.457871 L338.526887, 226.457871 C337.969712, 226.859178 337.275687, 227.196864 336.435037, 227.470927 L336.659862, 227.877129 C336.914012, 227.784143 337.158387, 227.686263 337.392987, 227.588383 L337.392987, 227.935856 L339.958924, 227.935856 Z M339.822074, 227.529655 L337.520062, 227.529655 C337.964824, 227.319213 338.350937, 227.089196 338.673512, 226.834708 C339.005862, 227.09409 339.391974, 227.324107 339.822074, 227.529655 Z M338.546437, 229.071263 L338.961874, 228.968489 C338.873899, 228.611227 338.776149, 228.293118 338.663737, 228.019054 L338.233637, 228.156086 C338.360712, 228.449726 338.463349, 228.753153 338.546437, 229.071263 Z M340.755587, 229.634072 L340.755587, 229.203401 L339.787862, 229.203401 C339.954037, 228.904867 340.095774, 228.567182 340.213074, 228.195238 L339.753649, 228.072888 C339.616799, 228.508454 339.465287, 228.885291 339.289337, 229.203401 L336.601212, 229.203401 L336.601212, 229.634072 L340.755587, 229.634072 Z M337.485849, 229.120203 L337.906174, 229.012535 C337.793762, 228.674849 337.671574, 228.376316 337.534724, 228.116934 L337.109512, 228.253966 C337.265912, 228.52803 337.388099, 228.816775 337.485849, 229.120203 Z M342.910974, 229.761316 L342.910974, 229.501934 L344.978387, 229.501934 L344.978387, 229.761316 L345.447587, 229.761316 L345.447587, 227.632429 L343.575674, 227.632429 C344.401662, 227.221334 344.973499, 226.70257 345.291187, 226.081033 L345.291187, 225.669938 L343.458374, 225.669938 C343.541462, 225.552482 343.614774, 225.430132 343.683199, 225.302888 L343.174899, 225.24416 C342.881649, 225.748242 342.324474, 226.174019 341.498487, 226.526387 L341.811287, 226.927694 C342.319587, 226.682994 342.735024, 226.408931 343.067374, 226.105503 L344.758449, 226.105503 C344.543399, 226.457871 344.215937, 226.771086 343.771174, 227.040256 C343.570787, 226.868966 343.301974, 226.6781 342.959849, 226.467659 L342.559074, 226.717252 C342.891424, 226.908118 343.165124, 227.089196 343.370399, 227.255591 C342.822999, 227.510079 342.143637, 227.710733 341.327424, 227.867341 L341.571799, 228.317588 C341.879712, 228.244178 342.172962, 228.165874 342.446662, 228.082676 L342.446662, 229.761316 L342.910974, 229.761316 Z M344.978387, 229.051687 L342.910974, 229.051687 L342.910974, 228.0631 L344.978387, 228.0631 L344.978387, 229.051687 Z" id="客户签名" fill="#000000" fill-rule="nonzero"/>\n <line x1="321.334524" y1="0.489399293" x2="321.31125" y2="276.510601" id="直线" stroke="#19191E" stroke-width="0.5" stroke-linecap="square"/>\n </g>\n </g>\n</g>\n</g>\n<g transform="scale(0.4 0.4) translate(860 48)">\n <path d="M38.8491421, 23.3640631 L37.488295, 23.3640631 C37.1875869, 23.3640631 36.9438391, 23.1200601 36.9438391, 22.8191544 L36.9438391, 4.54457329 C36.9438391, 4.24366752 37.1875869, 3.99966456 37.488295, 3.99966456 L52.2808851, 3.99966456 C52.5814762, 3.99966456 52.825224, 4.24366752 52.825224, 4.54457329 L52.825224, 10.2162372 C52.825224, 10.5172601 52.5814762, 10.761146 52.2808851, 10.761146 L41.1061484, 10.761146 C40.8055573, 10.761146 40.5618095, 10.5172601 40.5618095, 10.2162372 L40.5618095, 8.85396541 C40.5618095, 8.55294255 40.8055573, 8.30893959 41.1061484, 8.30893959 L50.2394389, 8.30893959 C50.3146451, 8.30893959 50.3755821, 8.24805593 50.3755821, 8.17277095 L50.3755821, 6.58803959 C50.3755821, 6.51287169 50.3146451, 6.45187095 50.2394389, 6.45187095 L39.5296242, 6.45187095 C39.4544179, 6.45187095 39.393481, 6.51287169 39.393481, 6.58803959 L39.393481, 22.8191544 C39.393481, 23.1200601 39.1497332, 23.3640631 38.8491421, 23.3640631" id="Fill-1" fill="#000000"></path>\n <path d="M52.3203128, 14.574348 L41.1061601, 14.574348 C40.805569, 14.574348 40.5618212, 14.330345 40.5618212, 14.0294393 L40.5618212, 12.6670503 C40.5618212, 12.3661446 40.805569, 12.1221416 41.1061601, 12.1221416 L52.3203128, 12.1221416 C52.6209039, 12.1221416 52.8646517, 12.3661446 52.8646517, 12.6670503 L52.8646517, 14.0294393 C52.8646517, 14.330345 52.6209039, 14.574348 52.3203128, 14.574348" id="Fill-3" fill="#000000"></path>\n <path d="M48.0038482, 17.2115353 L45.4181801, 17.2115353 L45.4181801, 11.8859716 C45.4181801, 11.5850658 45.661811, 11.3410628 45.962519, 11.3410628 L47.4595094, 11.3410628 C47.7601005, 11.3410628 48.0038482, 11.5850658 48.0038482, 11.8859716 L48.0038482, 17.2115353 Z" id="Fill-5" fill="#000000"></path>\n <path d="M43.2016308, 20.8637235 L50.2073914, 20.8637235 C50.2830655, 20.8637235 50.3442364, 20.8020202 50.3435406, 20.7262669 L50.3224815, 18.6407675 C50.3217798, 18.5659508 50.2610767, 18.5057697 50.1863383, 18.5057697 L43.2016308, 18.5057697 C43.1264246, 18.5057697 43.0654876, 18.5667704 43.0654876, 18.6419383 L43.0654876, 20.7274378 C43.0654876, 20.8027227 43.1264246, 20.8637235 43.2016308, 20.8637235 M52.4043964, 23.3350146 L41.0241584, 23.3350146 C40.7235673, 23.3350146 40.4798195, 23.0911287 40.4798195, 22.7901058 L40.4798195, 16.4623034 C40.4798195, 16.1612805 40.7235673, 15.9172776 41.0241584, 15.9172776 L52.3445121, 15.9172776 C52.6433488, 15.9172776 52.8862779, 16.1583534 52.888851, 16.4573859 L52.9487573, 22.7853054 C52.9514254, 23.0880845 52.7068589, 23.3350146 52.4043964, 23.3350146" id="Fill-7" fill="#000000"></path>\n <path d="M76.4699993, 6.20043315 C77.674235, 6.73023806 79.3169594, 7.00831245 80.2025919, 7.12820643 C80.5290315, 7.17234708 80.8248272, 6.93665707 80.8574594, 6.60870491 L80.9737192, 5.44090952 C81.0044801, 5.13087121 80.7871656, 4.85010388 80.478855, 4.80748532 C79.5501806, 4.67939547 78.3189268, 4.43574375 77.5299045, 4.11423121 C77.2683785, 4.00768481 76.9704776, 4.10802576 76.8220534, 4.34863329 L76.2000521, 5.35684324 C76.0122119, 5.66137861 76.142624, 6.05641988 76.4699993, 6.20043315" id="Fill-9" fill="#000000"></path>\n <path d="M83.0945238, 8.52632937 L84.774325, 8.52632937 C85.0953844, 8.52632937 85.3557407, 8.26570048 85.3557407, 7.94430502 L85.3557407, 6.53765836 C85.3557407, 6.46623715 85.4136366, 6.40828059 85.4849831, 6.40828059 L88.8448195, 6.40828059 C88.916166, 6.40828059 88.974062, 6.46623715 88.974062, 6.53765836 L88.974062, 7.94430502 C88.974062, 8.26570048 89.2344183, 8.52632937 89.5554776, 8.52632937 L91.2352789, 8.52632937 C91.5564552, 8.52632937 91.8168115, 8.26570048 91.8168115, 7.94430502 L91.8168115, 6.40828059 L91.8168115, 4.65354333 C91.8168115, 4.33203079 91.5564552, 4.07151898 91.2352789, 4.07151898 L83.0945238, 4.07151898 C82.7733475, 4.07151898 82.5131081, 4.33203079 82.5131081, 4.65354333 L82.5131081, 6.40828059 L82.5131081, 7.94430502 C82.5131081, 8.26570048 82.7733475, 8.52632937 83.0945238, 8.52632937" id="Fill-11" fill="#000000"></path>\n <path d="M88.9740035, 14.5535422 C88.9740035, 16.1431911 88.3273233, 17.6610675 87.2182943, 18.773248 C87.1924458, 18.7993577 87.1483513, 18.7993577 87.1222689, 18.7734821 C86.0062221, 17.6624725 85.3557992, 16.1526749 85.3557992, 14.5472196 L85.3557992, 12.3660626 C85.3557992, 12.2946414 85.4136951, 12.2366848 85.4850416, 12.2366848 L88.844761, 12.2366848 C88.9161075, 12.2366848 88.9740035, 12.2946414 88.9740035, 12.3660626 L88.9740035, 14.5535422 Z M92.8055456, 21.0230162 L91.5289107, 21.0230162 C90.8212936, 21.0230162 90.1288815, 20.9018343 89.4736631, 20.6721156 C89.4294516, 20.6565434 89.4163519, 20.6003431 89.4482824, 20.5660375 C90.9522905, 18.9471177 91.816753, 16.7959341 91.816753, 14.5535422 L91.816753, 10.4819476 C91.816753, 10.1605521 91.5563967, 9.89992323 91.2353373, 9.89992323 L83.0945823, 9.89992323 C82.773406, 9.89992323 82.5130496, 10.1605521 82.5130496, 10.4819476 L82.5130496, 14.5472196 C82.5130496, 16.8123259 83.3814889, 18.9554306 84.8952047, 20.572243 C84.9274861, 20.6065486 84.9143864, 20.6631001 84.8698241, 20.6785552 C84.2220912, 20.9034735 83.5382173, 21.0230162 82.8356295, 21.0230162 L80.0554544, 21.0230162 C79.9841078, 21.0230162 79.9263289, 20.9651767 79.9263289, 20.8936384 L79.9263289, 9.14648797 C79.9263289, 8.82497542 79.6659725, 8.56446362 79.3447962, 8.56446362 L76.6949162, 8.56446362 C76.3738569, 8.56446362 76.1135006, 8.82497542 76.1135006, 9.14648797 L76.1135006, 10.3192009 C76.1135006, 10.6405963 76.3738569, 10.9012252 76.6949162, 10.9012252 L76.9552726, 10.9012252 C77.0261512, 10.9012252 77.0835793, 10.9587134 77.0835793, 11.0296663 L77.0835793, 22.7781047 C77.0835793, 23.0996173 77.3439357, 23.3601291 77.664995, 23.3601291 L82.8356295, 23.3603632 C84.3588192, 23.3603632 85.8222417, 22.9609899 87.1199296, 22.2056813 C87.15841, 22.1832011 87.2054285, 22.1832011 87.2440258, 22.2055642 C88.5431173, 22.9607557 90.011686, 23.3603632 91.5289107, 23.3603632 L92.8055456, 23.3603632 C93.1267219, 23.3603632 93.3870783, 23.0997344 93.3870783, 22.7782218 L93.3870783, 21.6051576 C93.3870783, 21.2836451 93.1267219, 21.0230162 92.8055456, 21.0230162 L92.8055456, 21.0230162 Z" id="Fill-13" fill="#000000"></path>\n <path d="M56.5224007, 18.2891409 C56.5262604, 18.7230541 56.9282571, 19.0431616 57.3513069, 18.9480895 C58.6909841, 18.6468324 61.3663617, 17.5252852 63.1696743, 13.3532326 C64.9991862, 9.1208817 65.1226976, 5.51914502 65.1271421, 5.36787255 L65.1473764, 4.66700799 C65.1562655, 4.36001385 64.9100615, 4.10641 64.6032715, 4.10641 L58.5368288, 4.10641 L58.5368288, 6.55849931 L62.5522344, 6.55849931 C62.3721137, 7.85813123 61.9411105, 10.0205548 60.9215571, 12.3794453 C59.602816, 15.4301849 57.8492121, 16.2797461 57.0028786, 16.5160215 C56.7090713, 16.5979803 56.5097689, 16.8707859 56.5124321, 17.1760238 L56.5224007, 18.2891409 Z" id="Fill-15" fill="#000000"></path>\n <path d="M72.2347762, 10.8335507 L65.5051617, 10.8335507 C65.2044537, 10.8335507 64.9607059, 10.5895477 64.9607059, 10.288642 L64.9607059, 8.92625304 C64.9607059, 8.62534727 65.2044537, 8.38134431 65.5051617, 8.38134431 L72.2347762, 8.38134431 C72.5353672, 8.38134431 72.779115, 8.62534727 72.779115, 8.92625304 L72.779115, 10.288642 C72.779115, 10.5895477 72.5353672, 10.8335507 72.2347762, 10.8335507" id="Fill-17" fill="#000000"></path>\n <path d="M63.8777125, 18.5281678 L63.1470539, 17.3743054 C62.9966414, 17.1367421 63.0486893, 16.8196787 63.2739571, 16.6515462 C66.2572944, 14.4244922 66.869237, 10.0537481 66.9314605, 9.53939831 L66.9314605, 4.10623437 C66.9314605, 3.80532861 67.1752083, 3.56132564 67.4759164, 3.56132564 L68.8367636, 3.56132564 C69.1374716, 3.56132564 69.3811024, 3.80532861 69.3811024, 4.10623437 L69.3811024, 9.66514648 L69.3757222, 9.72251762 C69.352096, 9.97307728 68.768458, 15.6882965 64.6504772, 18.6822503 C64.3990099, 18.8651355 64.0441487, 18.7909042 63.8777125, 18.5281678" id="Fill-19" fill="#000000"></path>\n <path d="M72.7791384, 18.470422 C72.7791384, 18.8016525 72.485799, 19.0618131 72.1588915, 19.0104132 C70.8106762, 18.7988425 69.1589457, 17.8196694 67.9490959, 14.748206 C67.2068581, 12.8637397 66.9528177, 11.005266 66.9422912, 10.9270539 L69.3700613, 10.6006239 C69.6179027, 12.4274849 70.6629538, 16.0679763 72.3917619, 16.5525868 C72.6229948, 16.6174513 72.7791384, 16.83312 72.7791384, 17.0733763 L72.7791384, 18.470422 Z" id="Fill-21" fill="#000000"></path>\n <path d="M58.4546166, 23.3640631 L57.0937694, 23.3640631 C56.7930613, 23.3640631 56.5493135, 23.1200601 56.5493135, 22.8191544 L56.5493135, 20.0946107 C56.5493135, 19.7935878 56.7930613, 19.5495849 57.0937694, 19.5495849 L58.4546166, 19.5495849 C58.7552076, 19.5495849 58.9989554, 19.7935878 58.9989554, 20.0946107 L58.9989554, 22.8191544 C58.9989554, 23.1200601 58.7552076, 23.3640631 58.4546166, 23.3640631" id="Fill-23" fill="#000000"></path>\n <path d="M72.1514411, 23.3640631 L70.7905939, 23.3640631 C70.4898859, 23.3640631 70.2461381, 23.1200601 70.2461381, 22.8191544 L70.2461381, 20.0946107 C70.2461381, 19.7935878 70.4898859, 19.5495849 70.7905939, 19.5495849 L72.1514411, 19.5495849 C72.4520322, 19.5495849 72.69578, 19.7935878 72.69578, 20.0946107 L72.69578, 22.8191544 C72.69578, 23.1200601 72.4520322, 23.3640631 72.1514411, 23.3640631" id="Fill-25" fill="#000000"></path>\n <path d="M63.020139, 23.3640631 L61.6592918, 23.3640631 C61.3585837, 23.3640631 61.1148359, 23.1200601 61.1148359, 22.8191544 L61.1148359, 20.0946107 C61.1148359, 19.7935878 61.3585837, 19.5495849 61.6592918, 19.5495849 L63.020139, 19.5495849 C63.32073, 19.5495849 63.5644778, 19.7935878 63.5644778, 20.0946107 L63.5644778, 22.8191544 C63.5644778, 23.1200601 63.32073, 23.3640631 63.020139, 23.3640631" id="Fill-27" fill="#000000"></path>\n <path d="M67.58579, 23.3640631 L66.2249428, 23.3640631 C65.9242348, 23.3640631 65.680487, 23.1200601 65.680487, 22.8191544 L65.680487, 20.0946107 C65.680487, 19.7935878 65.9242348, 19.5495849 66.2249428, 19.5495849 L67.58579, 19.5495849 C67.8863811, 19.5495849 68.1301289, 19.7935878 68.1301289, 20.0946107 L68.1301289, 22.8191544 C68.1301289, 23.1200601 67.8863811, 23.3640631 67.58579, 23.3640631" id="Fill-29" fill="#000000"></path>\n <path d="M70.6227424, 6.9848137 C70.4716282, 6.35162367 70.3032036, 5.77732686 70.1755986, 5.36917218 C70.0663565, 5.02026199 70.2520914, 4.64816918 70.5960752, 4.52499685 L71.4987842, 4.20196222 C71.7881469, 4.09834292 72.1060483, 4.25441583 72.1999684, 4.54735989 C72.3462873, 5.00375315 72.5592742, 5.71211109 72.7487518, 6.51249702 C72.8371747, 6.88622901 72.5969358, 7.25914141 72.2209045, 7.33524599 L71.420186, 7.49740727 C71.0597106, 7.57035057 70.7082413, 7.34285644 70.6227424, 6.9848137" id="Fill-31" fill="#000000"></path>\n <path d="M61.8409096, 12.1542343 C60.8289586, 11.8535627 59.7602813, 11.3272703 59.153485, 11.0058749 C58.879795, 10.8609249 58.7808456, 10.517986 58.9364044, 10.2499808 L59.4837843, 9.30640123 C59.630454, 9.05373405 59.9491741, 8.96158898 60.2075421, 9.09775762 C60.7380795, 9.37723703 61.6444143, 9.82215606 62.4604547, 10.0646369 L61.8409096, 12.1542343 Z" id="Fill-33" fill="#000000"></path>\n <path d="M60.0378544, 15.1965087 C58.6209826, 14.5548886 57.7242387, 14.0537693 57.2259827, 13.7498194 C56.9540472, 13.5839114 56.8828176, 13.2213024 57.0705408, 12.9638348 L57.7152327, 12.0791484 C57.8815519, 11.8510688 58.1938392, 11.7887802 58.4359495, 11.933613 C58.8760757, 12.1970519 59.68042, 12.6423222 60.935417, 13.2106477 L60.0378544, 15.1965087 Z" id="Fill-35" fill="#000000"></path>\n <path d="M56.525161, 10.2198083 L56.525161, 8.67511966 C56.525161, 8.52384719 56.5941683, 8.38451728 56.7030595, 8.27984423 C56.9228301, 8.06815643 57.2491527, 7.50100174 57.5047136, 6.34983228 C57.6975832, 5.48165474 57.7810937, 4.5952121 57.81665, 4.05568923 C57.8357147, 3.76555519 58.0793456, 3.54251025 58.369761, 3.54801319 L59.7364562, 3.57342041 C60.0451177, 3.57915753 60.2866432, 3.83966933 60.2699177, 4.14818556 C60.1750619, 5.90608408 59.6874494, 10.096636 57.2082162, 10.747857 C56.8631798, 10.8384799 56.525161, 10.5769144 56.525161, 10.2198083" id="Fill-37" fill="#000000"></path>\n <path d="M101.739101, 20.9810767 L98.7683955, 20.9810767 C98.697049, 20.9810767 98.639153, 20.9231202 98.639153, 20.851699 L98.639153, 10.7979338 L98.639153, 9.65999478 L98.639153, 9.0431965 C98.639153, 8.72168395 98.3789137, 8.46117215 98.0577374, 8.46117215 L95.4078574, 8.46117215 C95.086798, 8.46117215 94.8264417, 8.72168395 94.8264417, 9.0431965 L94.8264417, 10.2159094 C94.8264417, 10.5373049 95.086798, 10.7979338 95.4078574, 10.7979338 L95.667278, 10.7979338 C95.7386245, 10.7979338 95.7965205, 10.8558903 95.7965205, 10.9273115 L95.7965205, 22.7355798 C95.7965205, 23.0570924 96.0568768, 23.3176042 96.3779361, 23.3176042 L98.639153, 23.3176042 L101.739101, 23.3176042 C102.060277, 23.3176042 102.320517, 23.0570924 102.320517, 22.7355798 L102.320517, 21.5631011 C102.320517, 21.2415885 102.060277, 20.9810767 101.739101, 20.9810767" id="Fill-39" fill="#000000"></path>\n <path d="M95.1828936, 6.20382859 C96.3868954, 6.73375058 98.0296198, 7.01182497 98.9152524, 7.13171894 C99.241692, 7.17597668 99.5374876, 6.94016959 99.5701199, 6.61210034 L99.6860287, 5.44453913 C99.7169066, 5.13438372 99.4993582, 4.85349931 99.1909307, 4.81111492 C98.263192, 4.68372757 97.0328738, 4.4405442 96.2429158, 4.11809498 C95.9813898, 4.01131441 95.683255, 4.11165536 95.5348308, 4.35237998 L94.9130634, 5.36023868 C94.7251063, 5.66477405 94.8555183, 6.05981532 95.1828936, 6.20382859" id="Fill-41" fill="#000000"></path>\n <path d="M111.594336, 10.1164583 L107.836831, 10.1164583 C107.765484, 10.1164583 107.707588, 10.0585017 107.707588, 9.98708053 L107.707588, 4.65624797 C107.707588, 4.33485251 107.447349, 4.0743407 107.12629, 4.0743407 L105.446371, 4.0743407 C105.125312, 4.0743407 104.864956, 4.33485251 104.864956, 4.65636505 L104.864956, 9.98708053 C104.864956, 10.0585017 104.80706, 10.1164583 104.735713, 10.1164583 L100.978442, 10.1164583 C100.653172, 10.1164583 100.389541, 10.3803655 100.389541, 10.705976 L100.389541, 11.8637022 C100.389541, 12.1891956 100.653172, 12.4531028 100.978208, 12.4531028 L104.735713, 12.4531028 C104.80706, 12.4531028 104.864956, 12.5110594 104.864956, 12.5823635 L104.864956, 22.7821324 C104.864956, 23.1035279 105.125195, 23.3640397 105.446254, 23.3640397 L107.126173, 23.3640397 C107.447349, 23.3640397 107.707588, 23.1035279 107.707588, 22.7820153 L107.707588, 12.5823635 C107.707588, 12.5110594 107.765484, 12.4531028 107.836831, 12.4531028 L111.594219, 12.4531028 C111.919372, 12.4531028 112.183004, 12.1891956 112.183004, 11.863468 L112.183004, 10.7057419 C112.183004, 10.3802485 111.919489, 10.1164583 111.594336, 10.1164583" id="Fill-43" fill="#000000"></path>\n <path d="M130.660068, 10.9998333 L130.660068, 9.82700334 C130.660068, 9.50560788 130.399712, 9.24497899 130.078653, 9.24497899 L115.19261, 9.24497899 C114.871434, 9.24497899 114.611078, 9.50560788 114.611078, 9.82700334 L114.611078, 10.9998333 C114.611078, 11.3211117 114.871434, 11.5818577 115.19261, 11.5818577 L122.43089, 11.5818577 C122.502237, 11.5818577 122.560133, 11.6396972 122.560133, 11.7112355 L122.560133, 13.0951678 C122.560133, 13.1667061 122.502237, 13.2246627 122.43089, 13.2246627 L115.19261, 13.2246627 C114.871434, 13.2246627 114.611078, 13.4854087 114.611078, 13.8069212 L114.611078, 14.979517 C114.611078, 15.3007954 114.871434, 15.5615414 115.19261, 15.5615414 L122.43089, 15.5615414 C122.502237, 15.5615414 122.560133, 15.6194979 122.560133, 15.6910362 L122.560133, 17.0242713 C122.560133, 17.0955754 122.502237, 17.1534149 122.43089, 17.1534149 L115.19261, 17.1534149 C114.871434, 17.1534149 114.611078, 17.4141608 114.611078, 17.7354392 L114.611078, 18.9082692 C114.611078, 19.2296647 114.871434, 19.4902935 115.19261, 19.4902935 L122.528787, 19.4902935 C122.577326, 19.4902935 122.610309, 19.5433326 122.58797, 19.5865366 C122.117083, 20.5027185 121.25917, 21.0994955 120.20792, 21.0994955 L115.19261, 21.0994955 C114.871434, 21.0994955 114.611078, 21.3602414 114.611078, 21.681754 L114.611078, 22.8548181 C114.611078, 23.1760965 114.871434, 23.4368425 115.19261, 23.4368425 L120.208154, 23.4368425 C123.077103, 23.4368425 125.402882, 21.108628 125.402882, 18.2366756 L125.402882, 11.7112355 C125.402882, 11.6396972 125.460778, 11.5818577 125.532125, 11.5818577 L130.078653, 11.5818577 C130.399712, 11.5818577 130.660068, 11.3211117 130.660068, 10.9998333" id="Fill-45" fill="#000000"></path>\n <path d="M115.179815, 8.01029354 L116.859733, 8.01029354 C117.180792, 8.01029354 117.441149, 7.74966465 117.441149, 7.42826919 L117.441149, 6.63572789 C117.441149, 6.56430667 117.499045, 6.50635011 117.570508, 6.50635011 L127.675515, 6.50635011 C127.746861, 6.50635011 127.804757, 6.56418959 127.804757, 6.6356108 L127.804757, 7.42826919 C127.804757, 7.74978174 128.064997, 8.01029354 128.386056, 8.01029354 L130.065974, 8.01029354 C130.38715, 8.01029354 130.647507, 7.74966465 130.647507, 7.42826919 L130.647507, 6.50635011 L130.647507, 4.75137869 C130.647507, 4.42998322 130.38715, 4.16947142 130.066091, 4.16947142 L124.093452, 4.16947142 C124.078597, 4.16947142 124.06655, 4.15741177 124.06655, 4.14254211 L124.06655, 4.14254211 C124.06655, 3.82102956 123.806311, 3.56051776 123.485135, 3.56051776 L121.805217, 3.56051776 C121.484157, 3.56051776 121.223801, 3.82102956 121.223801, 4.14254211 L121.223801, 4.14254211 C121.223801, 4.15741177 121.211871, 4.16947142 121.1969, 4.16947142 L115.179932, 4.16947142 C114.858755, 4.16947142 114.598399, 4.42998322 114.598399, 4.75149577 L114.598399, 6.50635011 L114.598399, 7.42826919 C114.598399, 7.74978174 114.858755, 8.01029354 115.179815, 8.01029354" id="Fill-47" fill="#000000"></path>\n <path d="M130.817768, 21.1634233 C130.542791, 20.9116928 130.296587, 20.6304571 130.082548, 20.3235801 C129.485108, 19.4671109 129.169312, 18.3971977 129.169312, 17.2298707 L129.169312, 14.1558314 C129.169312, 13.8343188 128.908956, 13.573807 128.587779, 13.573807 L126.907978, 13.573807 C126.586802, 13.573807 126.326446, 13.8343188 126.326446, 14.1558314 L126.326446, 17.2298707 C126.326446, 18.9829688 126.877919, 20.5572796 127.810453, 21.8941443 C128.174087, 22.415285 128.673044, 22.8888896 129.185336, 23.3074647 C129.448265, 23.5223138 129.839502, 23.4621326 130.030851, 23.1815995 L130.895781, 21.9138144 C131.058825, 21.6783585 131.028883, 21.3566118 130.817768, 21.1634233" id="Fill-49" fill="#000000"></path>\n <g id="Group-51" transform="translate(126.326446, 13.573807)"></g>\n <g id="Group-5">\n <path d="M0.439321138, 22.0819235 C-0.480347222, 23.6764899 0.090191028, 25.7228833 1.71841222, 26.605228 C3.28768481, 27.4556088 5.25345693, 26.8481772 6.14575629, 25.301264 L18.5095237, 3.86401108 C18.8325714, 3.30399852 18.6408715, 2.58791304 18.0814446, 2.26452715 L14.4349355, 0.157015927 C13.8755086, -0.166252878 13.160172, 0.0256477273 12.8372413, 0.585660293 L0.439321138, 22.0819235 Z" id="Fill-52" fill="#3C6EFF"></path>\n <path d="M1.16993291, 21.21021 C-0.238985448, 22.3936947 -0.402146756, 24.5120947 0.826416955, 25.8986029 C2.01041833, 27.2349992 4.06531511, 27.3373306 5.43224429, 26.1890882 L24.3748628, 10.2778468 C24.8696099, 9.86219878 24.9341727, 9.12363318 24.5189593, 8.62825096 L21.81247, 5.39942668 C21.3972566, 4.90404446 20.6594634, 4.83941411 20.1645992, 5.25506216 L1.16993291, 21.21021 Z" id="Fill-55" fill="#FF5F5F"></path>\n <path d="M2.15574301, 20.6401165 C0.42740276, 21.2697941 -0.449574649, 23.2046065 0.231024383, 24.9281994 C0.887178459, 26.5893866 2.78312455, 27.38907 4.45988477, 26.7781259 L27.6963942, 18.3119021 C28.3034245, 18.0907305 28.6164135, 17.4187856 28.3954732, 16.811237 L26.9553261, 12.8504038 C26.7343858, 12.2427381 26.0632606, 11.9294214 25.4562304, 12.150593 L2.15574301, 20.6401165 Z" id="Fill-58" fill="#10FFB9"></path>\n <path d="M3.27493601, 20.4432984 C1.43571625, 20.4432984 -0.049461016, 21.9611748 0.00130027973, 23.8137943 C0.0501901913, 25.5994417 1.5586428, 27 3.34300761, 27 L28.0707763, 27 C28.7167547, 27 29.2403914, 26.4758151 29.2403914, 25.8291604 L29.2403914, 21.614138 C29.2403914, 20.9674833 28.7167547, 20.4432984 28.0707763, 20.4432984 L3.27493601, 20.4432984 Z" id="Fill-61" fill="#FFDD00"></path>\n </g> C83.7, 18.5, 83.5, 18.4, 83.4, 18.4z"/>\n</g>',
    designName: {

        x: 340,
        y: 55
    },
designDate: {

    x: 340,
    y: 272
},
designNameFont: 5,
desingnDateFont: 5
},
h.me = void 0,
h.toDataURL = function(e, t) {

    var n = new XMLHttpRequest;
    n.onload = function() {

        var e = new FileReader;
        e.onloadend = function() {

            t(e.result)
        },
    e.readAsDataURL(n.response)
},
n.open("GET", e),
n.responseType = "blob",
n.send()
},
h.OpeningMobileSvgs = {

    door: {

        background: function(e) {

            return '<rect id="background" fill="'.concat(e, '" width="100" height="20" x="-50" y="-10"/>')
        },
    base: function(e, t) {

        return "<line stroke=".concat(e, ' stroke-width="').concat(t, '" stroke-miterlimit="10" x1="-50" y1="5" x2="50" y2="5"/>')
    },
width: 100,
height: 20
},
hole: {

    background: function(e) {

        return '<rect id="background" fill="'.concat(e, '" width="100" height="20" x="-50" y="-10"/>')
    },
width: 100,
height: 20
},
window: {

    background: function(e) {

        return '<rect id="background" fill="'.concat(e, '" width="100" height="20" x="-50" y="-10"/>')
    },
base: function(e, t) {

    return '<g id="window">\n <line stroke="'.concat(e, '" stroke-width="').concat(t, '" stroke-miterlimit="10" x1="-50" y1="7.5" x2="50" y2="7.5"/>\n <line stroke="').concat(e, '" stroke-width="').concat(t, '" stroke-miterlimit="10" x1="-50" y1="-2.5" x2="50" y2="-2.5"/>\n <line stroke="').concat(e, '" stroke-width="').concat(t, '" stroke-miterlimit="10" x1="-50" y1="-12.5" x2="50" y2="-12.5"/>\n </g>')
},
width: 100,
height: 20
},
entry: {

    background: function(e) {

        return '<rect id="background" fill="'.concat(e, '" width="100" height="20" x="-50" y="-10"/>')
    },
swing: function(e, t) {

    return '<path fill="none" stroke-width="'.concat(t, '" stroke="').concat(e, '" stroke-miterlimit="10" d="\n M -49, 100\n A 98 98 0 0 0 49 0\n L -49, 0z"/>')
},
width: 100,
height: 20
}
}
}
