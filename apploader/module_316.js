/**
 * Module: module_316
 * Original ID: 316
 */

(e, n, t) => {

    Object.defineProperty(n, "__esModule", {

        value: !0
    });
var o = t(734),
i = t(564);
t(444),
n.default = function(e, n, t) {

    var r = function(e, n, o) {

        e  &&  window.open(e, "_blank"),
        t(n, {

            resourceCode: o
        })
};
try {

    if (function(e) {

        var n = e.biz,
        i = e.env;
        (0, o.getAPIPromise)("resourceConfigs", n, i, {

            scene: "toolLoading"
        }).then(function(e) {

        if (e  &&  e.ret  &&  e.ret[0].includes("SUCCESS")  &&  e.data) {

            var n = e.data.data  &&  e.data.data[0];
            if (n) {

                var o = n.resourceContent;
                if (!o) return;
                var i = o.linkNameMdsKeyValue,
                a = o.linkUrlMdsKeyValue,
                s = o.contentMdsKeyValue;
                "2"   == =  o.templateId ? (l = a, c = n.resourceCode, d = document.querySelector(".loadingsvg"), (p = document.createElement("div")).id = "adsenseWrapper", p.className = "member-ad-wrapper", p.innerHTML = '<ins class="adsbygoogle"\n id="loading-ads"\n data-ad-client="ca-pub-7767741762729915"\n data-ad-slot="2319331646"\n ></ins>\n <a id="closeAds" class="ads-close-btn">Subscribe & Remove Ads</a>', d.append(p), new Promise(function(e) {

                    var n = document.createElement("script");
                    n.setAttribute("src", "//pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7767741762729915"), n.setAttribute("type", "text/javascript"), n.setAttribute("async", "async"), n.setAttribute("crossorigin", "anonymous"), n.onload = function() {

                        e(!0)
                    }, document.body.appendChild(n)
            }).then(function() {

            var e = document.getElementById("loading-ads"),
            n = document.getElementById("closeAds");
            e.style.display = "block", p.style.display = "flex";
            var t = window.adsbygoogle  ||  [];
            t.onload = function() {

                t.push({
                }), l  &&  (l  &&  (n.style.display = "block"), n.addEventListener("click", function() {

                r(l, "loadingPageAds_clickRemove", c)
            }))
    }
})) : function(e) {

var n = e.linkNameMdsKeyValue,
t = e.linkUrlMdsKeyValue,
o = e.contentMdsKeyValue,
i = e.resourceCode,
a = e.resourceRule,
s = document.querySelector(".loadingsvg"),
l = document.createElement("div");
l.id = "memberAdWrapper", l.className = "member-ad-wrapper", l.innerHTML = '<p id="memberAdText" class="member-ad-text">\n '.concat(o, '\n </p>\n <a id="memberAdBtn" class="member-ad-btn">').concat(n, "</a>"), s.append(l);
var c = document.getElementById("memberAdBtn");
if (n  &&  (c.style.display = "block"), a) {

    var d = a.bgColor,
    p = a.bgImage,
    u = a.fontColor;
    d  &&  (l.style.backgroundColor = d), p  &&  (l.style.backgroundImage = p), l.style.color = u
}
l.style.display = "flex", l.addEventListener("click", function() {

    r(t, "loadingPageAds_clickContent", i)
})
}({

linkNameMdsKeyValue: i,
linkUrlMdsKeyValue: a,
contentMdsKeyValue: s,
resourceRule: n.resourceRule,
resourceCode: n.resourceCode
}), t("loadingPageAds_expose", {

resourceCode: n.resourceCode
})
}
}
var l, c, d, p
})
}({

biz: e,
env: n
}), "global"  ! ==   e) return;
! function(e) {

    var n = e.biz,
    t = e.env;
    (0, o.getAPIPromise)("getUserMemberInfo", n, t).then(function(e) {

        if (e  &&  e.ret  &&  e.ret[0].includes("SUCCESS")  &&  e.data) {

            var n = e.data.data,
            t = n.memberType,
            o = n.groupUser,
            i = n.stylerMember,
            r = document.getElementById("memberLevel");
            r.innerHTML = o ? "Team" : {

                1: "Basic",
                2: "Pro",
                3: "Master"
            }[t], !o  &&  t > 1  &&  r.classList.add("dark"), (o  ||  t > 1  ||  !i)  &&  (r.style.display = "block"), !o  &&  i  &&  (document.getElementById("stylerMember").style.display = "block")
    }
})
}({

biz: e,
env: n
}),
window.globalClientUser = {

    messageListener: (0, i.loginMessageListener)(e)
}
} catch (e) {

console.log(e)
}
}
}
