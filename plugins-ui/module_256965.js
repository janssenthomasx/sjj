/**
 * Module: module_256965
 * Original ID: 256965
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(420799)),
a = n(500677),
r = n(734883),
s = n(432079),
l = n(687600),
c = n(695304),
u = (n(942446), ["esc", "tab", "r", "u", "o", "l", "x", "c", "n", "b", "ctrl+b", "shift+q", "ctrl+p", "ctrl+0", "ctrl+l", "ctrl+s", "ctrl+shift+s", "ctrl+z", "ctrl+y", "meta+b", "meta+q", "meta+p", "meta+0", "meta+l", "meta+s", "meta+shift+s", "meta+z", "meta+y"]);
t.default = function() {

    var e = this;
    return [{

            stepNum: 0,
            stepAccurateNum: 0,
            trackPoint: "new user guide experience panel",
            stepTip: {
            },
        showGuide: !0,
        showStepTip: !1,
        showNextStepTip: !1,
        showGuideToolbarMask: !1,
        showMask: !1,
        showMasks: !1,
        callback: function() {

            e._handler.resetView(),
            HSApp.App.getApp().hotkey.disable();
            var t = document.querySelector(".welcomecontainer");
            t  &&  (t.style.display = "none")
        },
    exitCallback: function() {

        HSApp.App.getApp().hotkey.enable();
        var e = document.querySelector(".welcomecontainer");
        e  &&  (e.style.display = "block")
    }
},
{

    stepNum: 1,
    stepAccurateNum: 1,
    trackPoint: "open design",
    showStepTip: !0,
    requireAddClass: !0,
    stepTip: {

        style: "left",
        tip: ResourceManager.getString("plugin_guide_step_1_text"),
        ele: document.querySelector("html"),
        position: {

            top: "calc((100% - 560px) / 2 + 450px)",
            left: "calc((100% - 840px) / 2 + 310px)"
        }
},
isAsync: !0,
buildBlocks: {

    element: ".open-designs-contents .listItem .item-img"
},
showNextStepTip: !1,
showGuideToolbarMask: !1,
showMask: !1,
showMasks: !1,
getSignal: function() {

    return HSApp.App.getApp().signalDocumentOpened
},
signalCallback: function() {

    HSApp.App.getApp().designMetadata.get("designId")  &&  e.updateGuide(2, 2)
},
callback: function() {

    HSApp.App.getApp().hotkey.disable();
    var e = document.querySelector("html");
    e  &&  (e.style.pointerEvents = "none")
},
exitCallback: function() {

    HSApp.App.getApp().hotkey.enable();
    var e = document.querySelector("html");
    e  &&  (e.style.pointerEvents = "auto");
    var t = document.querySelector(".welcomecontainer");
    t  &&  (t.style.display = "none")
}
},
{

    stepNum: 2,
    stepAccurateNum: 2,
    trackPoint: "room scene operation",
    showStepTip: !1,
    showNextStepTip: !0,
    nextStepTipArr: [{

            txt: "".concat(ResourceManager.getString("plugin_guide_step_3_1_txt")),
            imageurl: l,
            title: "".concat(ResourceManager.getString("plugin_guide_step_3_1_title"))
        },
    {

        txt: "".concat(ResourceManager.getString("plugin_guide_step_3_2_txt")),
        imageurl: a,
        title: "".concat(ResourceManager.getString("plugin_guide_step_3_2_title"))
    },
{

    txt: "".concat(ResourceManager.getString("plugin_guide_step_3_3_txt")),
    imageurl: r,
    title: "".concat(ResourceManager.getString("plugin_guide_step_3_3_title"))
},
{

    txt: "".concat(ResourceManager.getString("plugin_guide_step_3_4_txt")),
    imageurl: s,
    title: "".concat(ResourceManager.getString("plugin_guide_step_3_4_title"))
}],
nextStepTipCallBack: function() {

    HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Catalog).closeIndependent(),
    Promise.resolve().then((function() {

        return "fp"   == =  HSApp.Config.TENANT ? HSApp.Catalog.Manager.showSpecialTopic({

            poolId: 19,
            attributes: {

                COVER: "https://hs-designs.homestyler.com/production/upload/images/500e7a9b-ca2e-47c2-ba33-1347a846c992i.png"
            }
    }) : HSApp.Catalog.Manager.showPageByCategoryId({

    categoryId: HSApp.Config.FURNITURE_CATEGORY_TREE_ID,
    menuId: HSApp.Catalog.DataConfig.MenuIdEnum.modelLibrary
}), ""
})).then((function() {

e.updateGuide(4, 3)
}))
},
showGuideToolbarMask: !1,
showMask: !1,
showMasks: !0,
callback: function() {

    setTimeout((function() {

        HSApp.App.getApp().hotkey.enable(), e.disableHotkey(u)
    }), 0);
var t = document.querySelector("html");
t  &&  (t.style.pointerEvents = "auto")
},
exitCallback: function() {

    e.enableHotKey(u)
}
},
{

    stepNum: 4,
    stepAccurateNum: 3,
    trackPoint: "choose furniture",
    stepTip: {

        style: "left",
        tip: "".concat(ResourceManager.getString("plugin_guide_step_9_text")),
        ele: "fp"   == =  HSApp.Config.TENANT ? ".catalogLibContainer .special-topic-model-page .model-list" : ".catalogLibContainer .product-page-content"
    },
setTimeoutDelayForBuildBlocks: 350,
isAsync: !0,
buildBlocks: {

    element: "fp"   == =  HSApp.Config.TENANT ? ".catalogLibContainer .special-topic-model-page .model-list" : ".catalogLibContainer .product-page-content"
},
showStepTip: !0,
showNextStepTip: !1,
showGuideToolbarMask: !1,
showMask: !1,
showMasks: !1,
getSignal: function() {

    return HSApp.App.getApp().cmdManager.signalCommandStarting
},
signalCallback: function(t) {

    "hsw.plugin.catalog.CmdPlaceProduct"   == =  t.data.cmd.type  &&  e.updateGuide(4, 4)
},
callback: function() {

    HSApp.App.getApp().hotkey.disable();
    var e = document.querySelector(".entry-container-mask");
    e  &&  (e.style.display = "block")
},
exitCallback: function() {

    HSApp.App.getApp().hotkey.enable()
}
},
{

    stepNum: 4,
    stepAccurateNum: 4,
    trackPoint: "adjust model angle position",
    showStepTip: !1,
    showNextStepTip: !0,
    nextStepTipArr: [{

            txt: "".concat(ResourceManager.getString("plugin_guide_step_11_1_txt")),
            imageurl: c,
            title: "".concat(ResourceManager.getString("plugin_guide_step_11_1_title")),
            position: {

                left: "unset",
                right: 0
            }
    }],
nextStepTipCallBack: function() {

    e.updateGuide(5, 5)
},
showGuideToolbarMask: !1,
showMask: !1,
showMasks: !0,
callback: function() {

    HSApp.App.getApp().hotkey.enable(),
    e.disableHotkey(u);
    var t = document.querySelector(".fptoolbarv2");
    t  &&  (t.style.zIndex = "1020")
},
exitCallback: function() {

    e.enableHotKey(u);
    var t = document.querySelector(".fptoolbarv2");
    t  &&  (t.style.zIndex = "1001")
}
},
{

    stepNum: 5,
    stepAccurateNum: 5,
    trackPoint: "click and then enter render env",
    stepTip: {

        style: "top",
        tip: "".concat(ResourceManager.getString("plugin_guide_step_13_text")),
        ele: ".toolrender"
    },
showStepTip: !0,
showNextStepTip: !1,
showGuideToolbarMask: !0,
showMask: !0,
showMasks: !1,
getSignal: function() {

    return HSApp.App.getApp().signalEnvironmentActivated
},
signalCallback: function(t) {

    t.data.newEnvironmentId   == =  HSFPConstants.Environment.Render  &&  e.updateGuide(5, 6)
},
callback: function() {

    var e = document.querySelector(".fptoolbarv2");
    e  &&  (e.style.zIndex = "4100"),
    HSApp.App.getApp().hotkey.disable();
    var t = document.querySelector(".toollist");
    t  &&  (t.style.background = "rgba(255, 255, 255, 0)", t.style.borderColor = "transparent"),
    document.querySelectorAll(".toolbar").forEach((function(e) {

        if ("none"  ! ==   e.style.display  &&  e.children)
        for (var t = 0; t < e.children.length; t++) {

            var n = e.children[t];
            if (n  &&  n.children) {

                n.style.pointerEvents = "none";
                for (var i = n.children, o = 0; o < i.length; o++) {

                    var a = i[o].className;
                    i[o]  &&  "toolBar_snapshot_render"   == =  i[o].getAttribute("data-toolbar-path") ? (i[o].style.border = "4px solid #376EFF", i[o].style.height = "50px", i[o].style.width = "50px", i[o].style.pointerEvents = "auto", i[o].style.background = "white", i[o].className = a + " toolitem-guide") : (i[o].style.opacity = 0, i[o].className = a + " for-user-guide-disabled")
                }
        }
}
})),
document.querySelector(".toolrender").querySelector(".dropmenus").style.display = "none"
},
exitCallback: function() {

    var e = document.querySelector(".fptoolbarv2");
    e  &&  (e.style.zIndex = "1001"),
    e.style.zIndex = "1001",
    HSApp.App.getApp().hotkey.enable();
    var t = document.querySelector(".toollist");
    t  &&  (t.style.background = "rgba(255, 255, 255, .9)", t.style.borderColor = "#f1f1f1"),
    document.querySelectorAll(".toolbar").forEach((function(e) {

        if ("none"  ! ==   e.style.display  &&  e.children)
        for (var t = 0; t < e.children.length; t++)
        if (e.children[t]  &&  e.children[t].children) {

            e.children[t].style.pointerEvents = "auto";
            for (var n = e.children[t].children, i = 0; i < n.length; i++)
            if (n[i]  &&  "toolBar_snapshot_render"   == =  n[i].getAttribute("data-toolbar-path")) {

                n[i].style.border = "none", n[i].style.height = "50px", n[i].style.pointerEvents = "auto", n[i].style.background = "white";
                var o = new RegExp("toolitem-guide", "g"),
                a = n[i].className.replace(o, "");
                n[i].className = a
            } else {

            var r = n[i].className;
            if ("string"  ==  typeof r) {

                var s = new RegExp("for-user-guide-disabled", "g"),
                l = r.replace(s, "");
                n[i].className = l, n[i].style.opacity = "unset"
            }
    }
}
})),
document.querySelector(".toolrender").querySelector(".dropmenus").style.display = "none"
}
},
{

    stepNum: 5,
    stepAccurateNum: 6,
    trackPoint: "change view for render in render environment",
    stepTip: {

        type: "render",
        style: "bottom",
        tip: "".concat(ResourceManager.getString("plugin_guide_step_17_text")),
        ele: ".submit-render-label"
    },
isAsync: !0,
buildBlocks: {

    element: ".main-content-canvas",
    middleBlock: {

        middleCenterBlock: {

            width: -248
        }
}
},
showStepTip: !0,
showNextStepTip: !1,
showGuideToolbarMask: !1,
showMask: !1,
showMasks: !1,
callback: function() {

    HSApp.App.getApp().hotkey.disable();
    var t = document.querySelector(".feedbackEntry");
    t  &&  (t.style.pointerEvents = "none");
    setTimeout((function() {

        var t = document.querySelector(".sideMask1"),
        n = document.querySelector(".editor2dContainer"),
        i = document.querySelector(".editor3dContainer");
        t  &&  n  &&  i  &&  (t.style.top = "41px", n.style.top = "90px", i.style.zIndex = "1"),
        function() {

            var t = document.querySelector(".submit-render-label");
            if (t) {

                var n = function() {

                    e.updateGuide(5, 7), t.removeEventListener("click", n)
                };
            t.addEventListener("click", n)
        }
}(),
function() {

    var e = document.querySelector("#render_tab .switch-view-container");
    e  &&  (e.style.display = "none");
    var t = document.querySelector("#render_tab .render-submit-preview");
    t  &&  (t.style.display = "none");
    var n = document.querySelector("#render_tab .camera-fit-container");
    n  &&  (n.style.display = "none");
    var i = document.querySelector(".render-submit-container .render-lightmix-button-disabled");
    i  &&  (i.style.pointerEvents = "none")
}()
}), 10)
},
exitCallback: function() {

    HSApp.App.getApp().hotkey.enable();
    var e = document.querySelector(".editor3dContainer"),
    t = document.querySelector(".editor2dContainer");
    e  &&  (e.style.zIndex = "0"),
    t  &&  (t.style.top = "");
    ! function() {

        var e = document.querySelector("#render_tab .switch-view-container");
        e  &&  (e.style.display = "flex");
        var t = document.querySelector("#render_tab .render-submit-preview");
        t  &&  (t.style.display = "inline-block");
        var n = document.querySelector("#render_tab .camera-fit-container");
        n  &&  (n.style.display = "inline-block");
        var i = document.querySelector(".render-submit-container .render-lightmix-button-disabled");
        i  &&  (i.style.pointerEvents = "")
    }()
}
},
{

    stepNum: 5,
    stepAccurateNum: 7,
    trackPoint: "click to view rendered image",
    stepTip: {

        style: "top",
        type: "render",
        tip: "".concat(ResourceManager.getString("plugin_guide_step_18_text")),
        ele: "#renderImageLite .render-image-lite-main"
    },
showStepTip: !0,
showNextStepTip: !1,
showGuideToolbarMask: !1,
showMask: !0,
showMasks: !1,
callback: function() {

    HSApp.App.getApp().hotkey.disable();
    var t = document.querySelector(".render-layout-header"),
    n = document.querySelector(".render-layout"),
    i = t.querySelectorAll(".ant-col");
    t  &&  n  &&  i  &&  (t.style.zIndex = "4100", t.style.marginTop = "0px", t.style.background = "unset", t.style.pointerEvents = "none", n.style.zIndex = "unset", i.forEach((function(e, t) {

        if (e)
        if (e.className.match("right-content")) {

            if (!e.children) return;
            (0, o.default)(e.children).forEach((function(e) {

                e.style.opacity = 0
            }))
    } else e.style.opacity = 0
})));
var a = document.querySelector("#picture-group"),
r = document.querySelector(".render-submit-button");
a  &&  r  &&  (r.style.pointerEvents = "none");
var s = document.querySelector("#showResultDashboard");
if (s) {

    s.style.zIndex = "2";
    var l = function() {

        e.updateGuide(5, 8),
        s.removeEventListener("click", l)
    };
s.addEventListener("click", l)
}
var c = document.querySelector("#render_tab #picture-group");
c  &&  (c.style.zIndex = "2");
var u = document.querySelector(".visibility-container");
if (u) {

    u.style.opacity = "1",
    u.style.left = "unset",
    u.style.right = "0",
    u.classList.add("hovered"),
    u.querySelectorAll(".delete-btn").forEach((function(e) {

        e.style.display = "none", e.classList.add("display-none-seted")
    }));
var d = function() {

    e.updateGuide(5, 8),
    u.querySelectorAll(".click-view-more").forEach((function(e) {

        e.removeEventListener("click", d)
    }))
};
u.querySelectorAll(".click-view-more").forEach((function(e) {

    e.addEventListener("click", d), e.classList.add("click-event-added")
}));
var p = setInterval((function() {

    u.querySelectorAll(".delete-btn").forEach((function(e) {

        e.classList.contains("display-none-seted")  ||  (e.style.display = "none")
    })), u.querySelectorAll(".click-view-more").forEach((function(e) {

    e.classList.contains("click-event-added")  ||  (e.addEventListener("click", d), clearInterval(p))
}))
}), 1e3)
}
var h = document.querySelector("#renderImageLite");
h  &&  (h.style.zIndex = "4100")
},
exitCallback: function() {

    HSApp.App.getApp().hotkey.enable();
    var e = document.querySelector(".render-layout-header"),
    t = document.querySelector(".render-layout"),
    n = e.querySelectorAll(".ant-col");
    e  &&  t  &&  n  &&  (e.style.zIndex = "unset", e.style.marginTop = "0px", e.style.background = "#001529", e.style.pointerEvents = "visible", t.style.zIndex = "1001", n.forEach((function(e, t) {

        if (e)
        if ("ant-col ant-col-xs-8 ant-col-sm-6 ant-col-md-6"  ! ==   e.className) e.style.opacity = 1;
        else {

            if (!e.children) return;
            (0, o.default)(e.children).forEach((function(e) {

                "picture-group"  ! ==   e.id ? e.style.opacity = 1 : e.style.pointerEvents = "visible"
            }))
    }
})));
var i = document.querySelector("#picture-group");
i  &&  (i.style.border = "unset");
var a = document.querySelector("#render_tab #picture-group");
a  &&  (a.style.zIndex = "1");
var r = document.querySelector(".visibility-container");
r  &&  (r.style.opacity = "0", r.style.left = "0", r.style.right = "unset", r.classList.remove("hovered"), r.querySelectorAll(".delete-btn").forEach((function(e) {

    e.style.display = "flex"
})));
var s = document.querySelector("#renderImageLite");
s  &&  (s.style.zIndex = "");
var l = document.querySelector(".feedbackEntry");
l  &&  (l.style.pointerEvents = "auto");
var c = document.querySelector(".render-panel-tab .ant-tabs-content");
c  &&  (c.style.height = "calc(100vh - 90px)")
}
},
{

    stepNum: 5,
    stepAccurateNum: 8,
    trackPoint: "click view the rendered images",
    setTimeoutDelayForBuildBlocks: 350,
    isAsync: !0,
    buildBlocks: {

        element: "#renderImageBrowser .ribpApp .ant-layout-has-sider",
        middleBlock: {

            height: -50
        }
},
stepTip: {

    style: "right",
    tip: "".concat(ResourceManager.getString("plugin_guide_finish_btn_tip")),
    ele: ".exit-all"
},
showStepTip: !0,
showNextStepTip: !1,
showGuideToolbarMask: !1,
showMask: !1,
showMasks: !1,
isFinalStep: !0,
callback: function() {

    HSApp.App.getApp().hotkey.disable();
    var e = document.querySelector(".feedbackEntry");
    e  &&  (e.style.display = "none")
},
exitCallback: function() {

    HSApp.App.getApp().hotkey.enable();
    var e = document.querySelector(".feedbackEntry");
    e  &&  (e.style.display = "block")
}
}]
}
}
