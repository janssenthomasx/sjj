/**
 * Module: Dialogue
 * Original ID: 465202
 * Exports: Dialogue
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Dialogue = function(e) {

    var t,
    n,
    i = null,
    C = e.interaction,
    k = e.isLoading,
    x = e.isHost,
    S = e.disableInteraction,
    w = e.uiRefresh,
    T = e.isProcess,
    M = e.setDialogueDataList,
    P = e.setLoading,
    E = e.customedCompData,
    A = e.setTextInputingFunc,
    H = e.setIsCurrentAIModeler,
    I = (0, r.useState)(!1),
    R = (0, a.default)(I, 2),
    D = R[0],
    z = R[1],
    F = (0, r.useState)(!1),
    O = (0, a.default)(F, 2),
    L = O[0],
    N = O[1],
    B = (0, r.useState)(!1),
    V = (0, a.default)(B, 2),
    G = V[0],
    U = V[1],
    j = (0, r.useState)(!1),
    W = (0, a.default)(j, 2),
    q = W[0],
    X = W[1],
    Z = (0, r.useState)(!1),
    K = (0, a.default)(Z, 2),
    Y = K[0],
    Q = K[1],
    $ = (0, r.useState)(!1),
    J = (0, a.default)($, 2),
    ee = J[0],
    te = J[1],
    ne = (0, r.useState)(!1),
    ie = (0, a.default)(ne, 2),
    oe = ie[0],
    ae = ie[1];
    var re = function(t) {

        var n = HSApp.App.getApp(),
        i = t.target;
        t.preventDefault();
        var o = i.getAttribute("href"),
        a = i.innerText,
        r = n.appParams.locale;
        o  &&  o.startsWith("http")  &&  (o  +=  "".concat(o.includes("?") ? "" : "?", "lang=").concat(r)),
        (0, b.showTeachingDialog)(o, a, e.newestUserReq, ue)
    },
se = function() {

    var e = document.querySelectorAll(".content li");
    e.length > 0  &&  (null  ==  e  ||  e.forEach((function(e) {

        e.addEventListener("click", re)
    }))),
document.querySelectorAll(".content .dropdown-item").forEach((function(e) {

    var t = e.querySelector("label"),
    n = e.querySelector(".dropdown-content"),
    i = e.querySelector(".dropdown-arrow");
    t.addEventListener("click", (function() {

        n.classList.toggle("dropdown-content-active"), i.classList.toggle("dropdown-arrow-active")
    }))
})),
w  &&  w(),
clearInterval(i),
i = null,
z(!0),
null  ==  A  ||  A(!1)
};
(0, r.useEffect)((function() {

    return function() {

        var e = document.querySelectorAll(".content li");
        null  ==  e  ||  e.forEach((function(e) {

            null  ==  e  ||  e.removeEventListener("click", re)
        })), i  &&  (clearInterval(i), i = null)
}
}), [e.content]);
var le = !e.disableInteraction  &&  C.selectionItem ? React.createElement("div", {

    className: C.selectionItem.length > 2 ? "content-multi-selection-area" : "content-selection-area"
}, C.selectionItem.map((function(t, n) {

var i = 0  ==  n ? "first-button" : "first-button_".concat(n + 1);
return React.createElement(React.Fragment, null, React.createElement(s.Button, {

    className: i,
    disabled: t.disabled  ||  e.isBlocked,
    onMouseEnter: function() {
    },
onClick: function() {

    var n;
    t.isConfirmUploadBtn ? null   == =  (n = document.getElementById("homecopilot-upload-button"))  ||  void 0   == =  n  ||  n.click() : (e.onCommit  &&  e.onCommit(), (0, u.markAutomatedInfo)(u.HomeGptStateEnum.Running, "selContent choose ".concat(t.index)), C.selectionCallback(t.index))
}
}, t.label), t.isConfirmUploadBtn  &&  React.createElement("input", {

id: "homecopilot-upload-button",
type: "file",
accept: "image/*",
onChange: function(e) {

    return function(e, t) {

        var n = e.target.files[0];
        H  &&  H(!1), n  &&  (C.selectionCallback(t), M([{

                avatar: _.default,
                content: ResourceManager.getString("homegpt_Image_To_Model_uploading"),
                isTemporary: !0,
                isHost: !0,
                isShowtime: !1,
                interaction: {
                },
            timestamp: Date.now()
        }]), NWTK.mtop.Design.getDesignUploadUrl({

    data: {

        fileType: "jpg",
        tenant: HSApp.Config.TENANT
    }
}).then((function(e) {

var t, i = e.data;
null  !=  e  &&  null  ! ==   (t = e.ret)  &&  void 0  ! ==   t  &&  null  ! ==   (t = t[0])  &&  void 0  ! ==   t  &&  t.includes("SUCCESS")  &&  i  &&  i.url  &&  NWTK.api.design.uploadFileToUrl(n, i.url, {

    headers: {

        "x-oss-object-acl": "public-read",
        "Content-Type": "image/jpeg"
    }
}).then((function(e) {

M([{

        avatar: adskUser.photo,
        content: e,
        isHost: !1,
        isShowtime: !1,
        interaction: {
        },
    timestamp: Date.now()
}]), P(!0), NWTK.mtop.HomeGPT.uploadImageTo3DModel({

data: {

    originalImageUrl: e,
    version: "V1",
    fromSource: 2
}
}).then((function(e) {

var t, n, i = null  ==  e  ||  null   == =  (t = e.ret)  ||  void 0   == =  t ? void 0 : t[0];
if (null  !=  i  &&  i.includes("SUCCESS")  &&  null  !=  e  &&  null  ! ==   (n = e.data)  &&  void 0  ! ==   n  &&  n.queueId) {

    var o;
    P(!1), M([{

            avatar: _.default,
            content: ResourceManager.getString("homegpt_Image_To_Model_sumbit_success"),
            customedCompData: {

                type: "link",
                text: ResourceManager.getString("homegpt_description_Image_To_Model"),
                onClick: function() {

                    adskUser.enterpriseId ? HSApp.Catalog.Manager.showPageByCategoryId({

                        menuId: HSApp.Catalog.DataConfig.MenuIdEnum.enterpriseModelLibrary,
                        selectCategoryId: "aimodeler",
                        refreshNum: Date.now()
                    }) : HSApp.Catalog.Manager.showPageByCategoryId({

                    custAttr: HSApp.Catalog.DataConfig.CustomAttributeIdEnum.aiResult,
                    menuId: HSApp.Catalog.DataConfig.MenuIdEnum.myModelLibrary,
                    subPageId: HSApp.Catalog.DataConfig.CustomAttributeIdEnum.aiModeler,
                    refreshNum: Date.now()
                })
        }
},
isHost: !0,
isShowtime: !0,
interaction: {
},
timestamp: Date.now()
}]), (0, b.trackLog)("Home.Copilot.ImageTo3DModel.Upload.Done", "上传生成3D模型成功", {

queueId: null  ==  e  ||  null   == =  (o = e.data)  ||  void 0   == =  o ? void 0 : o.queueId
})
} else {

var a = ResourceManager.getString("homegpt_Image_To_Model_sumbit_failed");
i.includes("FAIL_BIZ_NO_BENEFIT") ? (a = ResourceManager.getString("homegpt_no_grade_tip"), (0, b.bugAIModelerPopup)()) : i.includes("FAIL_BIZ_NO_ENOUGH_BENEFIT") ? (a = ResourceManager.getString("homegpt_Image_To_Model_sumbit_failed_grade"), (0, b.bugAIModelerPopup)()) : i.includes("FAIL_BIZ_PHOTO_STATUS_FAIL")  &&  (a = ResourceManager.getString("homegpt_Image_To_Model_sumbit_failed_detect")), P(!1), M([{

        avatar: _.default,
        content: a,
        isHost: !0,
        isShowtime: !0,
        interaction: {
        },
    timestamp: Date.now()
}])
}
}))
}))
})))
}(e, t.index)
},
style: {

    display: "none"
}
}))
}))) : null,
ce = e.isShowtime ? React.createElement("div", {

    className: "time-content"
}, (de = new Date(e.timestamp), pe = String(de.getFullYear()).slice(-2), he = String(de.getMonth() + 1).padStart(2, "0"), fe = String(de.getDate()).padStart(2, "0"), ge = String(de.getHours()).padStart(2, "0"), me = String(de.getMinutes()).padStart(2, "0"), "".concat(pe, "/").concat(he, "/").concat(fe, " ").concat(ge, ":").concat(me))) : null,
ue = e.content;
var de,
pe,
he,
fe,
ge,
me;
if ("object"   == =  (0, o.default)(ue)) {

    var ve,
    ye,
    be,
    _e,
    Ce,
    ke,
    xe,
    Se,
    we,
    Te,
    Me = null;
    if ("dropDown"   == =  (null   == =  (ve = ue)  ||  void 0   == =  ve ? void 0 : ve.type)) Me = React.createElement("div", null, (null   == =  (be = ue)  ||  void 0   == =  be  ||  null   == =  (be = be.data)  ||  void 0   == =  be ? void 0 : be.message)  &&  React.createElement("div", {

        className: "dropDown-title"
    }, null   == =  (_e = ue)  ||  void 0   == =  _e  ||  null   == =  (_e = _e.data)  ||  void 0   == =  _e ? void 0 : _e.message), (null   == =  (Ce = ue)  ||  void 0   == =  Ce  ||  null   == =  (Ce = Ce.data)  ||  void 0   == =  Ce ? void 0 : Ce.items)  &&  React.createElement("div", {

    className: "dropDown-content"
}, React.createElement(v.Dropdown, null   == =  (ke = ue)  ||  void 0   == =  ke ? void 0 : ke.data)), (null   == =  (xe = ue)  ||  void 0   == =  xe  ||  null   == =  (xe = xe.data)  ||  void 0   == =  xe ? void 0 : xe.tutorialTitle)  &&  React.createElement("div", {

className: "tutorial-title"
}, null   == =  (Se = ue)  ||  void 0   == =  Se  ||  null   == =  (Se = Se.data)  ||  void 0   == =  Se ? void 0 : Se.tutorialTitle), (null   == =  (we = ue)  ||  void 0   == =  we  ||  null   == =  (we = we.data)  ||  void 0   == =  we ? void 0 : we.tutorials)  &&  React.createElement("div", {

className: "tutorial-content"
}, React.createElement(y.TutorialList, null   == =  (Te = ue)  ||  void 0   == =  Te ? void 0 : Te.data)));
else if ("link"   == =  (null   == =  (ye = ue)  ||  void 0   == =  ye ? void 0 : ye.type)) {

    var Pe,
    Ee,
    Ae,
    He;
    Me = React.createElement("div", null, (null   == =  (Pe = ue)  ||  void 0   == =  Pe  ||  null   == =  (Pe = Pe.data)  ||  void 0   == =  Pe ? void 0 : Pe.message)  &&  React.createElement("div", {

        className: "link-title"
    }, null   == =  (Ee = ue)  ||  void 0   == =  Ee  ||  null   == =  (Ee = Ee.data)  ||  void 0   == =  Ee ? void 0 : Ee.message), (null   == =  (Ae = ue)  ||  void 0   == =  Ae  ||  null   == =  (Ae = Ae.data)  ||  void 0   == =  Ae ? void 0 : Ae.url)  &&  React.createElement("div", {

    className: "link-content"
}, React.createElement(m.LinkComponent, null   == =  (He = ue)  ||  void 0   == =  He ? void 0 : He.data)))
}
ue = p.default.renderToString(Me)
}
var Ie = !x  ||  le  ||  S ? React.createElement("div", {

    className: "content",
    dangerouslySetInnerHTML: {

        __html: ue
    }
}) : React.createElement(d.default, {

options: {

    wrapperClassName: "content",
    cursorClassName: "content-cursor",
    loop: !1,
    delay: 2,
    cursor: "",
    autoStart: !1
},
onInit: function(e) {

    i = setInterval((function() {

        !S  &&  w  &&  w()
    }), 200), null  ==  A  ||  A(!0), e.typeString(ue).callFunction(se).start()
}
});
"string"  ==  typeof ue  &&  (ue.endsWith(".jpg")  ||  ue.endsWith(".png"))  &&  (Ie = React.createElement("img", {

    className: "content-imag",
    src: ue
}));
var Re = C.customComponentData  ||  E;
if (Re) {

    var De = null;
    "radio"   == =  (null  ==  Re ? void 0 : Re.type) ? De = React.createElement(h.RadioComponent, Re): "checkbox"   == =  (null  ==  Re ? void 0 : Re.type) ? De = React.createElement(f.CheckboxComponent, Re) : "blockOption"   == =  (null  ==  Re ? void 0 : Re.type) ? De = React.createElement(g.BlockOptionsComponent, Re) : "link"   == =  (null  ==  Re ? void 0 : Re.type)  &&  (De = React.createElement(m.LinkComponent, Re)),
    De  &&  (Ie = React.createElement("div", null, Ie, React.createElement("div", {

        className: "selection-content"
    }, De)))
}
var ze = null;
!e.isHost  ||  null  ! ==   (t = C.selectionItem)  &&  void 0  ! ==   t  &&  t.length  ||  k  ||  T  ||  !ue  ||  !D  ||  (ze = React.createElement("div", {

    className: "message-actions"
}, React.createElement(s.Tooltip, {

overlayClassName: "action-item-popover",
title: ResourceManager.getString("homegpt_action_regenerate_tip"),
placement: "top",
trigger: "hover",
color: "dark"
}, React.createElement("span", {

className: "action-item",
onMouseOver: function() {

    N(!0)
},
onMouseLeave: function() {

    N(!1)
},
onClick: function() {

    e.onUserInput(e.newestUserReq), (0, b.trackLog)("Home.Copilot.Regenerate", "重新输入", {

        userQuery: e.newestUserReq,
        content: ue
    })
}
}, React.createElement(s.IconfontView, {

showType: "hs_toolbar_chongxinshengcheng",
customStyle: {

    fontSize: "12px",
    color: L ? "#1C1C1C" : "#B5B5B5"
}
}))), React.createElement(s.Tooltip, {

overlayClassName: "action-item-popover",
title: ResourceManager.getString("homegpt_action_like_tip"),
placement: "top",
trigger: "hover",
color: "dark"
}, React.createElement("span", {

className: "action-item ".concat(q ? "action-item-click" : ""),
onMouseOver: function() {

    !q  &&  U(!0)
},
onMouseLeave: function() {

    !q  &&  U(!1)
},
onClick: function() {

    q  ||  ((0, b.trackLog)("Home.Copilot.Like", "用户点赞", {

        userQuery: e.newestUserReq,
        content: ue
    }), X(!0)), te(!1), Q(!1)
}
}, React.createElement(s.IconfontView, {

showType: "hs_mian_zanzan",
customStyle: {

    fontSize: "12px",
    color: G  ||  q ? "#1C1C1C" : "#B5B5B5"
}
}))), React.createElement(s.Tooltip, {

overlayClassName: "action-item-popover",
title: ResourceManager.getString("homegpt_action_dislike_tip"),
placement: "top",
trigger: "hover",
color: "dark"
}, React.createElement("span", {

className: "action-item ".concat(ee ? "action-item-click" : ""),
onMouseOver: function() {

    !ee  &&  Q(!0)
},
onMouseLeave: function() {

    !ee  &&  Q(!1)
},
onClick: function() {

    ee  ||  ((0, b.trackLog)("Home.Copilot.Dislike", "用户吐槽", {

        userQuery: e.newestUserReq,
        content: ue
    }), te(!0), (0, b.popupFeedback)()), X(!1), U(!1)
}
}, React.createElement(s.IconfontView, {

showType: "hs_mian_tucao",
customStyle: {

    fontSize: "12px",
    color: Y  ||  ee ? "#1C1C1C" : "#B5B5B5"
}
})))));
var Fe = oe  &&  ze,
Oe = "main-content";
(null   == =  (n = C.selectionItem)  ||  void 0   == =  n ? void 0 : n.length) > 0 ? Oe  +=  " exist-selection" : Fe  &&  (Oe  +=  " exist-action");
var Le = React.createElement("div", {

    className: "dialogue"
}, ce, React.createElement("div", {

className: "".concat(e.isHost ? "host" : "guest")
}, React.createElement("div", {

className: "person-detail"
}, React.createElement("img", {

className: "avatar",
src: e.avatar
}), React.createElement("img", {

className: "arrow",
src: e.isHost ? l.default : c.default
})), React.createElement("div", {

className: Oe,
onMouseEnter: function() {

    ae(!0)
},
onMouseLeave: function() {

    ae(!1)
}
}, (k  ||  T)  &&  React.createElement("div", {

className: "loading-bar"
}, React.createElement("span", {

className: "loading"
}), React.createElement("span", {

className: "loading"
}), React.createElement("span", {

className: "loading"
})), ue  &&  React.createElement("div", {

className: "content-area ".concat(k  ||  T ? "content-area-isLoading" : "")
}, Ie), le, Fe), k  &&  React.createElement("div", {

className: "loading-stop",
onClick: function() {

    e.onDialogueTerminate(), (0, b.trackLog)("Home.Copilot.Stop", "停止", {

        userQuery: e.newestUserReq
    })
}
}, ResourceManager.getString("homegpt_query_stop"))));
return React.createElement("div", {

    className: "dialogue-container",
    key: e.timestamp
}, Le)
};
var o = i(n(194243)),
a = i(n(416996));
n(184928);
var r = n(304883),
s = n(500992),
l = i(n(571123)),
c = i(n(427512)),
u = n(509328),
d = i(n(128795)),
p = i(n(915281)),
h = n(833089),
f = n(562683),
g = n(645816),
m = n(541304),
v = n(410791),
y = n(653966),
b = n(901869),
_ = i(n(897730))
}
