/**
 * Module: module_623364
 * Original ID: 623364
 */

function(e) {

    e.exports = {

        storage: {
        },
    signalSkipBtnClicked: new HSCore.Util.Signal(this),
    initStorage: function(e) {

        this.storage[e] = new HSApp.Util.Storage("hsw.plugin.userguide")
    },
clearStorage: function(e) {

    this.storage[e]  ||  (this.storage[e] = new HSApp.Util.Storage("hsw.plugin.userguide")),
    this.storage[e].clear(e),
    delete this.storage[e]
},
getStorage: function(e) {

    return this.storage[e]  ||  (this.storage[e] = new HSApp.Util.Storage("hsw.plugin.userguide")),
    this.storage[e].get(e)
},
getTargetPoint: function(e, t) {

    var n = t.width,
    i = t.height,
    a = 0,
    o = 0,
    r = $(window).width(),
    l = $(window).height();
    return e.left > n  &&  e.right < n ? (o = e.left - n, a = e.top) : e.top < i  &&  e.bottom > i ? (a = e.top + e.height, (o = e.left + e.width / 2 - n / 2) < 0  &&  (o = 48), o + n > r  &&  (a = e.top + (e.height - i) / 2, o = e.left - n + 3)) : e.left < n  &&  e.right > n ? (o = e.left + e.width, o = e.width / 2 < 48 ? 48 : e.left + e.width / 2, (a = e.top + e.height / 2 - i / 2) < 0  &&  (a = 104), a + i > l  &&  (a = l - i - 33)) : e.bottom < i  &&  e.top > i ? (a = e.top - i, (o = e.left + e.width / 2 - n / 2) < 0  &&  (o = 48), o + n > r  &&  (o = r - n - 10)) : (o = e.width - n - 10, a = e.height / 2 - i / 2),
    {

        top: a,
        left: o
    }
},
getOffset: function(e) {

    for (var t = 0, n = 0; e  &&  !isNaN(e.offsetLeft)  &&  !isNaN(e.offsetTop);) t  +=  e.offsetLeft - e.scrollLeft,
    n  +=  e.offsetTop - e.scrollTop,
    e = e.offsetParent;
    return {

        top: n,
        left: t
    }
},
parseURL: function(e) {

    var t = "res/" + e;
    return /\.(gif|jpg|jpeg|png|svg|SVG|GIF|JPG|PNG)$/.test(e)  &&  (t = "res/ImgUserGuidePlugin/" + e),
    ResourceManager.parseURL(t, "./plugin/userguide/")
}
}
}
