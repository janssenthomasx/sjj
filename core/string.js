/**
 * Module: String
 * Original ID: 65426
 * Exports: String
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.String = void 0;
const o = /\b[a-f0-9]{
    8
}(?:-[a-f0-9]{
4
}){
3
}-[a-f0-9]{
12
}\b/i,
i = function (e) {

    return null  !=  e  &&  ""  !=  e  &&  "undefined"  !=  e  &&  2  ==  e.length ? "00" + e : e
},
n = {

    matchGUID(e) {

        if (!e) return;
        const t = o.exec(e);
        return t  &&  t[0]
    },
randomGUID: () => "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (function (e) {

    const t = 16 * Math.random() | 0;
    return ("x"   == =  e ? t : 3 & t | 8).toString(16)
})),
getDateTimeString: e => (e  ||  new Date).toISOString(),
getShortPinyin(e) {

    let t = -1;
    if (!String.prototype.localeCompare) throw Error("String.prototype.localeCompare not supported.");
    const o = e.length,
    i = new Array(o);
    for (let n = 0; n < o; n++) {

        const o = e.charAt(n);
        if (/[^\u4e00-\u9fa5]/.test(o)) i[n] = o;
        else {

            for (let e = 0; e < 23; e++)
            if ("驁簿錯鵽樲鰒餜靃攟鬠纙鞪黁漚曝裠鶸蜶籜鶩鑂韻糳"[e].localeCompare(o, "zh-CN-u-co-pinyin")  >=  0) {

                t = e;
                break
            }
        i[n] = "ABCDEFGHJKLMNOPQRSTWXYZ"[t]
    }
}
return i.join("")
},
format(e, t) {

    const o = t instanceof Array ? [0].concat(t) : arguments;
    return e  &&  "string"  ==  typeof e  &&  o.length - 1  &&  (e = e.replace(/\{
        (\d+)\
    }/g, (function (e, t) {

    return null  ==  o[++t] ? "" : o[t]
}))),
e  ||  ""
},
toAscii(e) {

    let t = "";
    for (let o = 0; o < e.length; o++) t  +=  "&#x" + i(e.charCodeAt(o).toString(16)) + ";
    ";
    return t
},
toUnicode(e, t = !0) {

    let o = "";
    for (let n = 0; n < e.length; n++) o  +=  t ? "\\u" + i(e.charCodeAt(n).toString(16)) : "&#" + e.charCodeAt(n) + ";
    ";
    return o
},
unicodeToStr: e => (e = (e = e.replace(/(\\u)(\w{
    1, 4
})/gi, (function (e) {

return String.fromCharCode(parseInt(escape(e).replace(/(%5Cu)(\w{
    1, 4
})/g, "$2"), 16))
}))).replace(/(&#x)(\w{
1, 4
});
/gi, (function (e) {

    return String.fromCharCode(parseInt(escape(e).replace(/(%26%23x)(\w{
        1, 4
    })(%3B)/g, "$2"), 16))
}))).replace(/(&#)(\d{
1, 6
});
/gi, (function (e) {

    return String.fromCharCode(parseInt(escape(e).replace(/(%26%23)(\d{
        1, 6
    })(%3B)/g, "$2")))
})),
getHashCode(e) {

    let t = 0;
    if (0   == =  e.length) return t;
    for (let o = 0; o < e.length; o++) t = (t << 5) - t + e.charCodeAt(o),
    t &= t;
    return t
}
};
t.String = n
}
