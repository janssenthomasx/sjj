/**
 * Module: VoiceRecorder
 * Original ID: 664366
 * Exports: VoiceStatus, VoiceRecorder
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.VoiceStatus = t.VoiceRecorder = void 0;
var a = i(n(796219)),
r = i(n(751224)),
s = i(n(416996)),
l = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var a,
        r,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return s;
    if (a = t ? i : n) {

        if (a.has(e)) return a.get(e);
        a.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((r = (a = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (r.get  ||  r.set) ? a(s, l, r) : s[l] = e[l]);
return s
}(e, t)
}(n(304883)),
c = n(500992);
n(218500);
var u = t.VoiceStatus = function(e) {

    return e[e.Recording = 1] = "Recording",
    e[e.Translate = 2] = "Translate",
    e[e.Done = 3] = "Done",
    e
}({
});
t.VoiceRecorder = function(e) {

    var t = [],
    n = (0, l.useState)(!1),
    i = (0, s.default)(n, 2),
    o = i[0],
    d = i[1],
    p = (0, l.useRef)(null),
    h = (0, l.useRef)(null),
    f = (0, l.useState)(!1),
    g = (0, s.default)(f, 2),
    m = g[0],
    v = g[1],
    y = (0, l.useRef)(!1),
    b = function() {

        var n = (0, r.default)(a.default.mark((function n() {

            var i, o, r;
            return a.default.wrap((function(n) {

                for (;;) switch (n.prev = n.next) {

                    case 0:
                    return n.prev = 0, e.onVoiceProcess(u.Recording), n.next = 1, navigator.mediaDevices.getUserMedia({

                        audio: !0
                    });
                case 1:
                i = n.sent, p.current = i, o = new MediaRecorder(i), h.current = o, o.ondataavailable = function(e) {

                    e.data.size > 0  &&  t.push(e.data)
                }, o.onstop = function() {

                var n = new Blob(t, {

                    type: "audio/wav"
                });
            t.length = 0, e.onVoiceProcess(u.Translate), NWTK.mtop.Design.getDesignUploadUrl({

                data: {

                    fileType: "wav",
                    tenant: HSApp.Config.TENANT
                }
        }).then((function(t) {

        var i = t.data;
        t  &&  t.ret[0].includes("SUCCESS")  &&  i  &&  i.url ? NWTK.api.design.uploadFileToUrl(n, i.url, {

            headers: {

                "x-oss-object-acl": "public-read",
                "Content-Type": "audio/wav"
            }
    }).then((function(t) {

    t  ||  e.onVoiceDone(ResourceManager.getString("homegpt_voice_error"), !1), NWTK.mtop.HomeGPT.chatDialogue({

        data: {

            type: "AIDesignCopilotMini",
            query: "",
            inputs: {

                speechToText: t,
                lang: "简体中文"
            }
    }
}).then((function(t) {

var n;
if (null  !=  t  &&  null  ! ==   (n = t.ret)  &&  void 0  ! ==   n  &&  n[0].includes("SUCCESS")) try {

    var i, o, a, r = (null  ==  t  ||  null   == =  (i = t.data)  ||  void 0   == =  i ? void 0 : i.message)  ||  (null  ==  t  ||  null   == =  (o = t.data)  ||  void 0   == =  o  ||  null   == =  (o = o.model)  ||  void 0   == =  o ? void 0 : o.message),
    s = null   == =  (a = JSON.parse(r))  ||  void 0   == =  a ? void 0 : a.text;
    s ? e.onVoiceDone(s, !0) : e.onVoiceDone(ResourceManager.getString("homegpt_voice_error"), !1)
} catch (t) {

e.onVoiceDone(ResourceManager.getString("homegpt_voice_error"), !1)
} else e.onVoiceDone(ResourceManager.getString("homegpt_voice_error"), !1)
}))
})) : e.onVoiceDone(ResourceManager.getString("homegpt_voice_error"), !1)
}))
}, o.start(), d(!0), y.current = !0, n.next = 3;
break;
case 2:
n.prev = 2, r = n.catch(0), console.error("Error accessing microphone:", r);
case 3:
case "end":
return n.stop()
}
}), n, null, [
[0, 2]
])
})));
return function() {

    return n.apply(this, arguments)
}
}(),
_ = function() {

    var e,
    t;
    null   == =  (e = h.current)  ||  void 0   == =  e  ||  e.stop(),
    h.current = null,
    null   == =  (t = p.current)  ||  void 0   == =  t  ||  t.getTracks().forEach((function(e) {

        return e.stop()
    })),
p.current = null,
d(!1),
y.current = !1
};
(0, l.useEffect)((function() {

    return document.addEventListener("keydown", C),
    function() {

        _(), document.removeEventListener("keydown", C)
    }
}), []);
var C = function(e) {

    "s"  ! ==   e.key  ||  y.current ? "e"   == =  e.key  &&  y.current  &&  _() : b()
},
k = function(e) {

    v(e)
};
return l.default.createElement("div", {

    className: "voice-recorder ".concat(o  ||  m ? "voice-recorder-hover" : ""),
    onMouseEnter: function() {

        return k(!0)
    },
onMouseLeave: function() {

    return k(!1)
}
}, l.default.createElement(c.IconfontView, {

showType: o ? "hs_xian_maikefengtingzhi" : m ? "hs_xian_luyin_hover" : "hs_xian_luyin",
iconOnclick: function() {

    o ? _() : b()
}
}))
}
}
