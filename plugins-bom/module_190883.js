/**
 * Module: module_190883
 * Original ID: 190883
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = n(a(684190)),
o = n(a(999944));
a(463269);
t.default = function() {

    return (0, o.default)((function e() {

        (0, r.default)(this, e), this.propertyBarPopup = void 0, this.isShow = !1, this.bgPngChecked = !0, this.bgPngDelete = !1, this.triggerTargetBound = void 0, this.isShow = !1, this.isPin = !1, this.propertyBarPopup = void 0
    }), [{

        key: "toggle",
        value: function(e) {

            return this.triggerTargetBound = e, this.isPin  ||  (this.isShow = !this.isShow), this.isShow  ||  this.isPin ? this.isPin  ||  this.updatePopup() : this.hide(!0), this.isShow
        }
}, {

key: "hide",
value: function(e) {

    (e  ||  this.isShow  &&  !this.isPin)  &&  (this.isShow = !1, this.propertyBarPopup  &&  this.propertyBarPopup.destroy(), this.isPin = !1)
}
}, {

key: "_onShowBackgroundToggle",
value: function() {

    var e, t = HSApp.App.getApp().floorplan;
    this.bgPngChecked = !this.bgPngChecked, null   == =  (e = t.scene.activeLayer.underlay)  ||  void 0   == =  e  ||  e.showBackground(this.bgPngChecked)
}
}, {

key: "onShowBackgroundToggleSetChecked",
value: function() {

    var e = HSApp.App.getApp().floorplan.scene.activeLayer.underlay;
    e ? (this.bgPngDelete = !1, e.show ? this.bgPngChecked = !0 : this.bgPngChecked = !1) : (this.bgPngChecked = !1, this.bgPngDelete = !0)
}
}, {

key: "_onDeleteBackgroundPngClk",
value: function() {

    var e = this;
    adskUser.isLogin() ? (this._statusBarExcuteDelete(), HSApp.App.getApp().floorplan.scene.activeLayer.underlay  &&  (this.isPin  ||  (this.isShow = !this.isShow), this.isShow  ||  this.isPin ? this.isPin  ||  this.updatePopup() : this.hide(!0))) : (adskUser.openLoginWindow(), $("body").unbind(adskUser.EVENT_CALLBACK_FUN).bind(adskUser.EVENT_CALLBACK_FUN, (function() {

        e._statusBarExcuteDelete()
    })))
}
}, {

key: "_statusBarExcuteDelete",
value: function() {

    var e = HSApp.App.getApp().cmdManager,
    t = e.createCommand(HSFPConstants.CommandType.UpdateUnderlay),
    a = HSApp.App.getApp().floorplan.scene.activeLayer;
    e.execute(t), e.receive("removeunderlay", {

        layer: a
    }), e.complete()
}
}, {

key: "updatePopup",
value: function() {

    var e = this,
    t = "box_pin_btn";
    e.propertyBarPopup  &&  e.propertyBarPopup.destroy(), e.onShowBackgroundToggleSetChecked();
    var a = [{

            id: t,
            type: PropertyBarControlTypeEnum.statusBtn,
            data: {

                icon: "./plugin/backgroundsetting/res/icons/pin.svg",
                left: !1,
                changed: function(t) {

                    e.isPin = t
                }
        }
}, {

id: "labelBackgroundPng",
type: PropertyBarControlTypeEnum.label,
data: {

    text: ResourceManager.getString("plugin_statusBarPopup_bgsetting_background_png")
}
}, {

id: "checkboxShowPng",
type: PropertyBarControlTypeEnum.colorCheckbox,
data: {

    text: ResourceManager.getString("plugin_statusBarPopup_bgsetting_show"),
    status: e.bgPngChecked ? ColorCheckbox.StatusEnum.checked : ColorCheckbox.StatusEnum.unchecked,
    disabled: e.bgPngDelete,
    onclick: function() {

        e.bgPngDelete  ||  (e._onShowBackgroundToggle(), e.updatePopup())
    }
}
}, {

id: "buttonDeletePng",
type: PropertyBarControlTypeEnum.imageButton,
data: {

    src: "./plugin/backgroundsetting/res/icons/delete_bg_png.svg",
    onclick: function() {

        e._onDeleteBackgroundPngClk(), e.hide(!0)
    }
}
}, {

id: "txtDeletePng",
type: PropertyBarControlTypeEnum.button,
data: {

    disabled: e.bgPngDelete,
    text: ResourceManager.getString("plugin_statusBarPopup_bgsetting_delete"),
    onclick: function() {

        e._onDeleteBackgroundPngClk(), e.hide(!0)
    }
}
}];
e.propertyBarPopup = PropertyBarPopup.create(a), e.propertyBarPopup.setLoseFocusHandler(e.hide.bind(e)), e.propertyBarPopup.updatePosition(e.triggerTargetBound);
var n = "#".concat(t),
r = $(n),
o = {

    left: r.offset().left,
    top: r.offset().top,
    width: r.outerWidth(),
    height: r.outerHeight()
};
e.propertyBarPopup.addBound({

    id: "pinBound",
    bound: o
}), !1   == =  e.bgPngDelete ? $(".backgroundPngShow").find(".inputlabel").addClass("txtColorShowNormal") : $(".backgroundPngShow").find(".inputlabel").removeClass("txtColorShowNormal")
}
}])
}()
}
