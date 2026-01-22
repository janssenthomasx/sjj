/**
 * Module: module_404
 * Original ID: 404
 */

function(e, n, t) {

    var o = this  &&  this.__importDefault  ||  function(e) {

        return e  &&  e.__esModule ? e : {

            default: e
        }
};
Object.defineProperty(n, "__esModule", {

    value: !0
}),
n.loadIndexByUser = n.LoadingImage = n.loadTitle = n.loadFavIcon = void 0;
var i = o(t(166)),
r = t(734);
n.loadFavIcon = function(e) {

    var n = document.getElementById("shortcut-icon");
    n  &&  n.setAttribute("href", e)
},
n.loadTitle = function(e) {

    e  &&  (document.title = e)
};
var a = function(e) {

    void 0   == =  e  &&  (e = {
    });
var t = e.title,
o = e.favIcon,
i = e.loadingImg,
r = e.loadingDescription,
a = e.logoImg,
s = e.logoTitle;
(0, n.loadTitle)(t),
(0, n.loadFavIcon)(o);
var l = document.querySelector(".load-container");
if (l) {

    var c = document.createElement("img");
    c.className = "loading-img",
    c.src = i  ||  "";
    var d = document.createElement("h1");
    d.className = "loading-logo";
    var p = document.createElement("span");
    if (p.className = "logo-title", a) {

        var u = document.createElement("img");
        u.className = "logo-img",
        u.src = a,
        p.appendChild(u)
    } else s  &&  (p.innerHTML = s);
d.appendChild(p);
var g = document.createElement("p");
g.className = "loading-desc",
g.innerHTML = r  ||  "",
l.appendChild(c),
l.appendChild(d),
l.appendChild(g)
}
};
n.LoadingImage = function(e, t, o) {

    (0, n.loadTitle)(i.default.DEFAULT_TITLE),
    (0, n.loadFavIcon)(i.default.DEFAULT_FAV_ICON);
    var r = document.querySelector(".load-container"),
    a = document.createElement("img"),
    s = t ? "" : "pre-",
    l = "https://".concat(s, "3d-assets.shejijia.com/v2/image/logo/").concat(o ? "haixun-loading" : "bootloader-loading", ".gif");
    e  &&  (l = "https://".concat(s, "3d-assets.shejijia.com/v2/image/logo/").concat(o ? "haixun-loading" : "bootloader-loading-newfp", ".gif")),
    a.src = l,
    r.appendChild(a)
},
n.loadIndexByUser = function(e, n) {

    var t = {

        title: i.default.DEFAULT_TITLE,
        favIcon: i.default.DEFAULT_FAV_ICON,
        loadingImg: i.default.DEFAULT_LOADING_IMG,
        loadingDescription: i.default.DEFAULT_LOADING_DESCRIPTION,
        logoImg: i.default.DEFAULT_LOGO_IMG,
        logoTitle: ""
    },
o = (0, r.getQueryStringsFromUrl)(location.search),
s = (null  ==  o ? void 0 : o.biz_tag)  ||  "";
if (s) {

    var l = {

        enterpriseCode: s,
        customTypeList: ["3D_TOOL_LOADING_LOGO",
            "TITLE_IMAGE"]
    },
c = {

    headers: {

        "ea-business-domain": (null  ==  o ? void 0 : o.mpdomain)  ||  ""
    }
};
(0, r.getAPIPromise)("getEnterpriseCode", e, n, l, c).then(function(e) {

    var n, o;
    if (!((null   == =  (n = null  ==  e ? void 0 : e.ret)  ||  void 0   == =  n ? void 0 : n.length)  &&  e.ret[0].includes("SUCCESS")  &&  Array.isArray(null   == =  (o = e.data)  ||  void 0   == =  o ? void 0 : o.result))) return Promise.reject();
    var i = e.data.result,
    r = i.find(function(e) {

        return "TITLE_IMAGE"   == =  e.customType
    });
r  &&  (r.firstImageName  &&  (t.title = r.firstImageName), r.firstImage  &&  (t.favIcon = r.firstImage));
var s = i.find(function(e) {

    return "3D_TOOL_LOADING_LOGO"   == =  e.customType
});
s  &&  (s.firstImageName  &&  (t.loadingDescription = s.firstImageName), s.firstImage  &&  (t.logoImg = s.firstImage)), a(t)
}).catch(function(e) {

console.error(e), a({

    loadingImg: i.default.DEFAULT_LOADING_IMG
})
})
} else a(t)
}
}
