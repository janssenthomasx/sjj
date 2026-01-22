/**
 * Module: module_269055
 * Original ID: 269055
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.getOptions = void 0;
var o = i(n(796219)),
a = i(n(751224)),
r = i(n(119479));
t.getOptions = function() {

    var e = {

        id: "create-room",
        pre: function() {

            return (0, a.default)(o.default.mark((function e() {

                return o.default.wrap((function(e) {

                    for (;;) switch (e.prev = e.next) {

                        case 0:
                        return e.abrupt("return", new Promise((function(e) {

                            setTimeout((function() {

                                e(!0)
                            }), 2800)
                    })));
                case 1:
                case "end":
                return e.stop()
            }
    }), e)
})))()
},
tip: {

    target: ".house-type-panel",
    targetDiff: {

        left: 8,
        top: -6,
        bottom: 8,
        right: 2
    },
popupPlacement: "RightTop",
popupInfo: {

    title: ResourceManager.getString("new_guide_step_create_room_title"),
    desc: ResourceManager.getString("new_guide_step_create_room_desc"),
    src: "".concat(HSApp.Config.RES_BASEPATH, "v2/image/newuserguide/create_room.gif"),
    mediaType: "image",
    moreUrl: "https://www.homestyler.com/forum/view/1658385306287579137"
}
}
},
t = {

    id: "modelLibrary",
    pre: function() {

        return (0, a.default)(o.default.mark((function e() {

            return o.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    return HSApp.Catalog.Manager.showSpecialTopic({

                        poolId: 19,
                        attributes: {

                            COVER: "https://hs-designs.homestyler.com/production/upload/images/500e7a9b-ca2e-47c2-ba33-1347a846c992i.png"
                        }
                }), e.abrupt("return", !0);
            case 1:
            case "end":
            return e.stop()
        }
}), e)
})))()
},
tip: {

    target: ".modelLibrary.hsc-sub-menu-container .hsc-menu-content",
    targetDiff: {

        left: 2,
        top: -4,
        bottom: 8,
        right: 2
    },
popupPlacement: "RightTop",
popupInfo: {

    title: ResourceManager.getString("new_guide_step_model_title"),
    desc: ResourceManager.getString("new_guide_step_model_desc"),
    src: "".concat(HSApp.Config.RES_BASEPATH, "v2/image/newuserguide/model_library.gif"),
    mediaType: "image",
    moreUrl: "https://www.homestyler.com/forum/view/1658388753577648130"
}
}
},
n = {

    id: "switch-view",
    pre: function() {

        return (0, a.default)(o.default.mark((function e() {

            return o.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    return e.abrupt("return", !0);
                    case 1:
                    case "end":
                    return e.stop()
                }
        }), e)
})))()
},
tip: {

    target: ".status-bar-plugin-container .viewswitch .views",
    popupPlacement: "TopLeft",
    popupInfo: {

        title: ResourceManager.getString("new_guide_step_switch_view_title"),
        desc: ResourceManager.getString("new_guide_step_switch_view_desc"),
        src: "".concat(HSApp.Config.RES_BASEPATH, "v2/image/newuserguide/switch_view.gif"),
        mediaType: "image",
        moreUrl: "https://www.homestyler.com/forum/view/1658375651582631937"
    }
}
},
i = {

    id: "toolrender",
    pre: function(e) {

        return (0, a.default)(o.default.mark((function e() {

            return o.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    return e.abrupt("return", !0);
                    case 1:
                    case "end":
                    return e.stop()
                }
        }), e)
})))()
},
tip: {

    target: ".toolitem.toolrender .tool-item-inner",
    popupPlacement: "BottomRight",
    popupInfo: {

        title: ResourceManager.getString("new_guide_step_to_render_env_title"),
        desc: ResourceManager.getString("new_guide_step_to_render_env_desc"),
        src: "".concat(HSApp.Config.RES_BASEPATH, "v2/image/newuserguide/render.gif"),
        mediaType: "image",
        moreUrl: "https://www.homestyler.com/forum/view/1658386400598122497"
    }
},
next: function() {

    return (0, a.default)(o.default.mark((function e() {

        return o.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return e.abrupt("return", new Promise((function(e) {

                    var t = document.querySelector(".toolitem.toolrender .tool-item-inner");
                    HSApp.App.getApp().environmentManager.signalEnvironmentActivated.listen((function t(n) {

                        n.data.newEnvironmentId   == =  HSFPConstants.Environment.Render  &&  (HSApp.App.getApp().environmentManager.signalEnvironmentActivated.unlisten(t), e(!0))
                    })), null  ==  t  ||  t.click()
            })));
        case 1:
        case "end":
        return e.stop()
    }
}), e)
})))()
}
},
s = {

    id: "toRenderImage",
    pre: function() {

        return (0, a.default)(o.default.mark((function e() {

            return o.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    return e.abrupt("return", !0);
                    case 1:
                    case "end":
                    return e.stop()
                }
        }), e)
})))()
},
tip: {

    target: ".render-submit-container .submit-render-label",
    popupPlacement: "TopLeft",
    popupInfo: {

        title: ResourceManager.getString("new_guide_step_to_render_image_title"),
        desc: ResourceManager.getString("new_guide_step_to_render_image_desc"),
        src: "".concat(HSApp.Config.RES_BASEPATH, "v2/image/newuserguide/render-image.gif"),
        mediaType: "image",
        moreUrl: "https://www.homestyler.com/forum/view/1658386400598122497"
    }
},
next: function() {

    return (0, a.default)(o.default.mark((function e() {

        var t;
        return o.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return null  ==  (t = document.querySelector(".render-submit-container .submit-render-label"))  ||  t.click(), e.abrupt("return", !0);
                case 1:
                case "end":
                return e.stop()
            }
    }), e)
})))()
}
},
l = {

    id: "select-upload-template",
    tip: {

        target: ".draw-area .house-type-button-group",
        targetDiff: {

            left: 6,
            top: -8,
            bottom: 8,
            right: 8
        },
    popupPlacement: "RightTop",
    popupInfo: {

        title: ResourceManager.getString("new_guide_step_select_upload_template_title"),
        desc: ResourceManager.getString("new_guide_step_select_upload_template_desc"),
        src: "".concat(HSApp.Config.RES_BASEPATH, "v2/image/newuserguide/select_upload_template.gif"),
        mediaType: "image",
        moreUrl: "https://www.homestyler.com/forum/view/1681934800681689090"
    }
}
},
c = {

    id: "AI-decorate",
    pre: function() {

        return (0, a.default)(o.default.mark((function e() {

            return o.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    return HSApp.Catalog.Manager.showPageByCategoryId({

                        categoryId: "public_styler_template",
                        menuId: HSApp.Catalog.DataConfig.MenuIdEnum.styler
                    }), e.abrupt("return", !0);
                case 1:
                case "end":
                return e.stop()
            }
    }), e)
})))()
},
tip: {

    target: ".styler.hsc-sub-menu-container .hsc-menu-content",
    targetDiff: {

        left: 2,
        top: -4,
        bottom: 8,
        right: 0
    },
popupPlacement: "RightTop",
popupInfo: {

    title: ResourceManager.getString("new_guide_step_AI_decorate_title"),
    desc: ResourceManager.getString("new_guide_step_AI_decorate_desc"),
    src: "".concat(HSApp.Config.RES_BASEPATH, "v2/image/newuserguide/AI_Decor.gif"),
    mediaType: "image",
    moreUrl: "https://www.homestyler.com/forum/view/1615549251821891586"
}
}
},
u = {

    id: "export-construction",
    pre: function() {

        return (0, a.default)(o.default.mark((function e() {

            return o.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    return e.abrupt("return", new Promise((function(e) {

                        setTimeout((function() {

                            var t = document.querySelector(".toolBar_export_floorplan"),
                            n = document.querySelector(".toolBar_export_floorplan .dropmenus");
                            t  &&  n  &&  (t.className  +=  " hover", n.className  +=  " dropmenusshow"), e(!0)
                        }), 100)
                })));
            case 1:
            case "end":
            return e.stop()
        }
}), e)
})))()
},
tip: {

    target: ".toolbar_whole_export1_item",
    popupPlacement: "BottomRight",
    popupInfo: {

        title: ResourceManager.getString("new_guide_step_export_construction_drawings_title"),
        desc: ResourceManager.getString("new_guide_step_export_construction_drawings_desc"),
        src: "".concat(HSApp.Config.RES_BASEPATH, "v2/image/newuserguide/Export_Construction_Drawings.gif"),
        mediaType: "image",
        moreUrl: "https://www.homestyler.com/forum/view/1640998543632289794"
    }
}
},
d = [e,
    t,
    n,
    i,
    s,
    r.default];
return "ezhome"   == =  HSApp.Config.TENANT ? [l,
    c,
    n,
    i,
    s,
    r.default] : "homeowner"   == =  adskUser.userIdentity ? [l,
    c,
    n,
    u,
    i,
    s,
    r.default] : d
}
}
