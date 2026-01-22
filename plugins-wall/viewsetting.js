/**
 * Module: ViewSetting
 * Original ID: 749079
 * Exports: ViewSetting
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ViewSetting = void 0;
var a = i(n(797560)),
o = i(n(684190)),
r = i(n(999944)),
l = i(n(126007)),
s = i(n(474653)),
c = i(n(690294)),
u = i(n(947458)),
d = i(n(961271)),
p = i(n(785539)),
g = i(n(291393)),
h = i(n(259063)),
f = i(n(452734)),
m = i(n(969927)),
v = i(n(729003));
n(69208);
var y = n(500992);

function A(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, C() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function C() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (C = function() {

    return !!e
})()
}
t.ViewSetting = function(e) {

    function t(e) {

        var n;
        (0, o.default)(this, t),
        (n = A(this, t, [e])).cameraRotateMode = void 0,
        n.mouseMode = void 0,
        n.unit = void 0,
        n.digits = void 0,
        n.unitMap = void 0,
        n.state = {

            itemIndex: 0,
            showDialog: !0,
            selectedIndex: 0
        },
    n.nextClick = n.nextClick.bind(n),
    n.completeClick = n.completeClick.bind(n),
    n.handleSelectedClick = n.handleSelectedClick.bind(n),
    n.viewMode = HSCore.Model.CameraTypeEnum.OrbitView,
    n.mouseMode = "mouseLeftButtonRotate",
    n.cameraRotateMode = "sameDirection";
    var i = HSCore.Util.Unit.LengthUnitTypeEnum;
    n.unit = i.meter;
    var r = [i.meter,
        i.centimeter,
        i.millimeter],
    l = r.slice();
    "fp"   == =  HSApp.Config.TENANT  &&  (r.splice(1, 0, i.inch), l.splice(1, 0, i.foot)),
    n.unitMap = (0, a.default)((0, a.default)((0, a.default)((0, a.default)({
    }, i.meter, {

    digits: 3
}), i.centimeter, {

digits: 1
}), i.millimeter, {

digits: 0
}), i.inch, {

digits: 0
}),
n.digits = n.unitMap[n.unit].digits;
var s = r.map((function(e, t) {

    return {

        id: e,
        tip: l[t]
    }
}));
return n.data = [{

        contentId: "viewsetting_unit",
        title: ResourceManager.getString("setting_measurement_unit"),
        subtitle: ResourceManager.getString("setting_measurement_unit_subtitle"),
        btns: s,
        buttonlabel: ResourceManager.getString("viewsetting_next")
    },
{

    contentId: "viewsetting_defaultview",
    title: ResourceManager.getString("viewsetting_defaultview"),
    subtitle: ResourceManager.getString("viewsetting_select_defaultview"),
    btns: [{

            id: HSCore.Model.CameraTypeEnum.OrbitView,
            icon: u.default,
            tip: ResourceManager.getString("viewsetting_birdview")
        },
    {

        id: HSCore.Model.CameraTypeEnum.FirstPerson,
        icon: d.default,
        tip: ResourceManager.getString("viewsetting_roam")
    }],
buttonlabel: ResourceManager.getString("viewsetting_next")
},
{

    contentId: "viewsetting_mouse_left_right_button_setting",
    title: ResourceManager.getString("viewsetting_mouse_left_right_button_setting"),
    subtitle: "",
    btns: [{

            id: "mouseLeftButtonRotate",
            icon: m.default,
            tip: ResourceManager.getString("setting_mouse_left_button_rotate")
        },
    {

        id: "mouseLeftButtonTranslation",
        icon: v.default,
        tip: ResourceManager.getString("setting_mouse_left_button_translation")
    }],
buttonlabel: ResourceManager.getString("viewsetting_next")
},
{

    contentId: "viewsetting_mouserotate",
    title: ResourceManager.getString("viewsetting_mouserotate"),
    subtitle: ResourceManager.getString("viewsetting_rotatedirection"),
    btns: [{

            id: "sameDirection",
            icon: p.default,
            tip: ResourceManager.getString("viewsetting_samedirection")
        },
    {

        id: "reverseDirection",
        icon: g.default,
        tip: ResourceManager.getString("viewsetting_reversedirection")
    }],
buttonlabel: ResourceManager.getString("viewsetting_complete")
}],
n
}
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "nextClick",
        value: function(e) {

            var t = this.state.itemIndex;
            this.setState({

                itemIndex: t + 1,
                selectedIndex: 0
            })
    }
}, {

key: "hide",
value: function() {

    this.setState({

        showDialog: !1
    })
}
}, {

key: "runAnimation",
value: function() {

    var e, t = $(".toolbar.active-toolbar").find("ul li:first"),
    n = "sameDirection"   == =  this.cameraRotateMode ? h.default : f.default;
    null   == =  (e = $(".view-wrapper"))  ||  void 0   == =  e  ||  e.css({

        "background-image": "url(".concat(n, ")")
    }), $(".view-wrapper").genieCollapse(t, ["top"], 3, (function() {

    var e;
    null   == =  (e = $(".view-setting"))  ||  void 0   == =  e  ||  e.remove()
})), setTimeout((function() {

t.addClass("viewsetting_toolbar_file_animation"), setTimeout((function() {

    t.removeClass("viewsetting_toolbar_file_animation")
}), 1e3)
}), 1100)
}
}, {

key: "completeClick",
value: function(e) {

    var t = this;
    this.hide(), this.runAnimation();
    var n = 0;
    "sameDirection"   == =  this.cameraRotateMode  &&  (n = 1);
    var i = 0;
    "mouseLeftButtonTranslation"   == =  this.mouseMode  &&  (i = 1);
    var a = HSApp.App.getApp(),
    o = a.getActive3DView();
    o  &&  o.switchCameraByType(this.viewMode), a.pluginManager.getPlugin("hsw.plugin.viewswitch.Plugin").onViewChanged();
    var r = {

        default3DView: this.viewMode,
        firstPersonCameraRotationType: n,
        mouseLeftAndRightButtonSetting: i
    };
if ("fp"   == =  HSApp.Config.TENANT) {

    var l = new HSApp.Util.Storage(HSFPConstants.PluginType.UserSetting);
    this.initUserCameraRotation(r, l)
} else {

var s = "".concat(HSApp.PartnerConfig.MEMBER_CENTER_URL, "/api/v2/members/").concat(adskUser.memberId, "/design/setting");
NWTK.ajax.put(s, r).then((function() {

    t.initUserCameraRotation(r)
})).catch((function(e) {
}))
}
this.setUnit()
}
}, {

key: "setUnit",
value: function() {

    var e = HSApp.App.getApp();
    appSettingsUtil.defaultDisplayLengthUnit = this.unit, e.floorplan.displayLengthUnit = this.unit;
    var t = this.unit   == =  HSCore.Util.Unit.LengthUnitTypeEnum.inch ? HSCore.Util.Unit.AreaUnitTypeEnum.foot : HSCore.Util.Unit.AreaUnitTypeEnum.meter;
    appSettingsUtil.defaultDisplayAreaUnit = t, e.floorplan.displayAreaUnit = t, e.appSettings.signalValueChanged.dispatch({

        fieldName: "displayLengthUnit",
        value: t
    }), e.signalPropertyBarRefresh.dispatch(), appSettingsUtil.defaultDisplayLengthDigits = this.digits, e.floorplan.displayLengthPrecisionDigits = this.digits;
var n = this.unit   == =  HSCore.Util.Unit.LengthUnitTypeEnum.inch ? 0 : 2;
appSettingsUtil.defaultDisplayAreaDigits = n, e.floorplan.displayAreaPrecisionDigits = n, new HSApp.Util.Storage(HSFPConstants.PluginType.UserSetting).set("user-setting-displayLength-unit", {

    unit: this.unit,
    digits: this.digits
})
}
}, {

key: "initUserCameraRotation",
value: function(e, t) {

    var n = e.default3DView,
    i = e.firstPersonCameraRotationType,
    a = e.mouseLeftAndRightButtonSetting;
    adskUser.customizedSetting.default3DView = n, adskUser.customizedSetting.firstPersonCameraRotationType = i, adskUser.customizedSetting.mouseLeftAndRightButtonSetting = a, HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.UserSetting).initSettingStatus({

        default3DView: !0,
        firstPersonCameraRotationType: !0,
        mouseLeftAndRightButtonSetting: !0
    }), t  &&  t.set("user-setting-camera-rotation", e)
}
}, {

key: "handleSelectedClick",
value: function(e, t, n, i) {

    this.setState({

        selectedIndex: t
    }), "viewsetting_defaultview"   == =  n ? this.viewMode = i : "viewsetting_mouse_left_right_button_setting"   == =  n ? this.mouseMode = i : "viewsetting_mouserotate"   == =  n ? this.cameraRotateMode = i : "viewsetting_unit"   == =  n  &&  (this.unit = i, this.digits = this.unitMap[i].digits)
}
}, {

key: "render",
value: function() {

    for (var e = this, t = this.data, n = t[this.state.itemIndex], i = n.contentId, a = n.title, o = n.subtitle, r = n.btns, l = n.buttonlabel, s = [], c = function(t) {

        var n = r[t],
        a = n.id,
        o = n.icon,
        l = n.tip,
        c = e.state.selectedIndex   == =  t ? "view-image-option-selected" : "";
        s.push(React.createElement("div", {

            key: a,
            className: "view-image-option ".concat(c),
            onClick: function(n) {

                return e.handleSelectedClick(n, t, i, a)
            }
    }, o  &&  React.createElement("img", {

    src: o
}), React.createElement("div", {

className: "view-tips"
}, React.createElement("p", {

className: "view-tips-text"
}, l)), e.state.selectedIndex   == =  t  &&  React.createElement("input", {

className: "view-checkbox",
type: "checkbox"
})))
}, u = 0; u < r.length; u++) c(u);
var d = {

    visibility: "hidden"
};
return o  &&  (d.visibility = "visible"), React.createElement("div", {

    className: "view-setting ".concat(this.state.showDialog ? "" : "view-setting-hide")
}, React.createElement("div", {

className: "view-setting-mask"
}), React.createElement("div", {

className: "view-wrapper"
}, React.createElement("div", {

className: "view-header"
}, React.createElement("div", {

className: "view-title"
}, "".concat(this.state.itemIndex + 1, "/").concat(t.length, " ").concat(a)), React.createElement("div", {

className: "view-subtitle",
style: d
}, o)), React.createElement("div", {

className: "view-content ".concat(r.length > 2 ? "view-content-more" : "")
}, s), React.createElement("div", {

className: "view-footer"
}, React.createElement("button", {

type: "button",
className: "view-buttonstyle btn",
onClick: function(n) {

    return e.state.itemIndex   == =  t.length - 1 ? e.completeClick(n) : e.nextClick(n)
}
}, l)), React.createElement("div", {

className: "view-close-btn"
}, React.createElement(y.IconfontView, {

showType: "hs_xian_guanbi",
iconOnclick: function() {

    return e.hide()
},
customStyle: {

    fontSize: "20px",
    color: "#000000"
}
}))))
}
}])
}(React.Component)
}
