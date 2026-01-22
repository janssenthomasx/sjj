/**
 * Module: module_761219
 * Original ID: 761219
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(194243)),
o = a(n(684190)),
i = a(n(999944)),
s = a(n(126007)),
l = a(n(474653)),
u = a(n(690294)),
c = a(n(664072)),
d = a(n(304883)),
p = a(n(276033)),
f = a(n(696578)),
g = n(635589),
h = a(n(376316));

function v(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return m(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? m(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var a = 0,
r = function() {
};
return {

    s: r,
    n: function() {

        return a  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[a++]
    }
},
e: function(e) {

    throw e
},
f: r
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var o,
i = !0,
s = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return i = e.done,
    e
},
e: function(e) {

    s = !0,
    o = e
},
f: function() {

    try {

        i  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw o
}
}
}
}

function m(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function y(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, S() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function S() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (S = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e) {

        var n,
        a;
        return (0, o.default)(this, t),
        (a = y(this, t, [e])).provincefield = void 0,
        a.cityfield = void 0,
        a.districtfield = void 0,
        a.style = void 0,
        a.neighborhoodfield = void 0,
        a.neighborhoodHints = void 0,
        a.bedroomnum = void 0,
        a.livingroom = void 0,
        a.bathroom = void 0,
        a.designName = void 0,
        a.designNameHints = void 0,
        a.result = void 0,
        a.projects = void 0,
        a.firstInputDesignName = void 0,
        a.acsprojectid = void 0,
        a.acsassetid = void 0,
        a.addressData = void 0,
        a.styles = void 0,
        a.clearLoadingStatusTimer = void 0,
        a.cities = void 0,
        a.districts = void 0,
        a.provinces = void 0,
        a.onAddressChanged = function() {

            var e = a.neighborhoodfield.current;
            if (e) {

                var t = a.computedNameLength(e.value),
                n = a._hasSpace(e.value);
                a.setState({

                    currentAddressLength: t,
                    checkAddress: t < 129  &&  !n
                }),
            a.onAddressTipsChanged(t, n)
        }
},
a.onAddressTipsChanged = function(e, t) {

    t ? a.setState({

        addressLengthMessage: ResourceManager.getString("save_title_error_space_tips")
    }) : e > 128 ? a.setState({

    addressLengthMessage: ResourceManager.getString("save_address_error_more_tips")
}) : a.setState({

addressLengthMessage: ResourceManager.getString("save_defaultAddress_tips")
})
},
a.handleAddressFieldsChange = function(e) {

    var t = a.computedNameLength(e.target.value),
    n = a._hasSpace(e.target.value);
    a.setState({

        currentAddressLength: t,
        checkAddress: t < 129  &&  !n
    }),
a.onAddressTipsChanged(t, n)
},
a.clearLoadingStatusTimer = null,
a.provincefield = d.default.createRef(),
a.cityfield = d.default.createRef(),
a.districtfield = d.default.createRef(),
a.style = d.default.createRef(),
a.neighborhoodfield = d.default.createRef(),
a.bedroomnum = d.default.createRef(),
a.livingroom = d.default.createRef(),
a.bathroom = d.default.createRef(),
a.designName = d.default.createRef(),
a.designNameHints = d.default.createRef(),
a.state = {

    isLoading: !0,
    checkDesignName: !0,
    checkDescription: !0,
    currentDesignNameLength: a.computedNameLength(a.props.designName)  ||  0,
    nameLengthMessage: ResourceManager.getString("save_defaultTitle_tips").replace("{
        min
    }", 3).replace("{
    max
}", 60),
checkAddress: !0,
currentAddressLength: null  ! ==   (n = a.props.address)  &&  void 0  ! ==   n  &&  n.neighbor ? a.computedNameLength(a.props.address.neighbor) : 0,
addressLengthMessage: ResourceManager.getString("save_defaultAddress_tips"),
documentStatus: a.props.documentStatus
},
a.onItemClicked = a.onItemClicked.bind(a),
a.onDesignNameChanged = a.onDesignNameChanged.bind(a),
a.onTitleTipsChanged = a.onTitleTipsChanged.bind(a),
a.handleFieldsChange = a.handleFieldsChange.bind(a),
a.getItemByValue = a.getItemByValue.bind(a),
a.setValueFromApi = a.setValueFromApi.bind(a),
a.getFormData = a.getFormData.bind(a),
a.disableLocation = a.disableLocation.bind(a),
a.enabledForm = a.enabledForm.bind(a),
a.checkRequired = a.checkRequired.bind(a),
a.saveDesignHandler = a.saveDesignHandler.bind(a),
a.onChangeRadioPrivacy = a.onChangeRadioPrivacy.bind(a),
a.result = [],
a.projects = [],
a.firstInputDesignName = !0,
a.acsprojectid = a.props.acsprojectid,
a.acsassetid = a.props.acsassetid,
a.firstInputDesignName = !0,
a.result.push(c.default.loadAddressData()),
HSApp.Config.USE_NATIVE_SIGNIN  ||  (a.result.push(c.default.loadStyleData()), a.acsprojectid = a.props.acsprojectid, a.acsassetid = a.props.acsassetid),
a
}
return (0, u.default)(t, e),
(0, i.default)(t, [{

        key: "componentDidMount",
        value: function() {

            var e = this;
            Promise.all(this.result).then((function(t) {

                var n = t[0] ? t[0] : [],
                a = t[1] ? t[1] : [],
                r = t[2] ? t[2] : [];
                e.addressData = n, e.styles = a  ||  [], e.provinces = n.provinces;
                var o = e.props.address;
                e.cities = o  &&  o.provinceId ? n.cityMap[o.provinceId] : n.cityMap[e.provinces[0].id], e.districts = o  &&  o.cityId ? n.districtMap[o.cityId] : n.districtMap[e.cities[0].id];
                e.projects = [{

                        id: "0",
                        name: "我的3D设计"
                    }].concat(r);
            var i = e.projects.find((function(t) {

                return t.id   == =  e.acsprojectid
            }));
        if (i  ||  (i = e.projects[0], e.acsprojectid = e.projects[0].id, e.acsassetid = "0"), "0"  ! ==   e.acsprojectid) e.setValueFromApi(i), e.disableLocation();
        else {

            var s = Object.assign({
            }, {

            address: o,
            basicAttributes: e.props.basicAttributes
        });
    e.setValueFromApi(s)
}
e.setState({

    isLoading: !1
})
})).catch((function(t) {

e.projects = [{

        id: "0",
        name: "我的3D设计"
    }], e.setState({

isLoading: !1
}), f.default.error(t)
})), this.state.isLoading  &&  !this.clearLoadingStatusTimer  &&  (this.clearLoadingStatusTimer = setTimeout((function() {

if (e.state.isLoading) {

    e.setState({

        isLoading: !1
    });
var t = ResourceManager.getString("backend_api_timeout");
LiveHint.show(t, null, null, {

    status: LiveHint.statusEnum.warning,
    canclose: !0
})
}
}), 3e4))
}
}, {

key: "componentWillUnmount",
value: function() {

    clearTimeout(this.clearLoadingStatusTimer)
}
}, {

key: "computedNameLength",
value: function(e) {

    var t, n = 0,
    a = v(e);
    try {

        for (a.s(); !(t = a.n()).done;) {

            var r = t.value;
            r.charCodeAt(0) > 127  ||  94   == =  r.charCodeAt(0) ? n  +=  2 : n++
        }
} catch (e) {

a.e(e)
} finally {

a.f()
}
return n
}
}, {

key: "onItemClicked",
value: function(e, t) {

    var n = this.provincefield.current,
    a = this.cityfield.current,
    r = this.districtfield.current,
    o = this.neighborhoodfield.current,
    i = this.addressData;
    switch (e) {

        case "province":
        n  &&  n.selectedText.current  &&  n.selectedText.current.classList.add("dark-color"), this.cities = i.cityMap[t.id], this.districts = i.districtMap[this.cities[0].id], a  &&  a.setDefaultValue(ResourceManager.getString("save_options_city")), r  &&  r.setDefaultValue(ResourceManager.getString("save_options_district")), o  &&  (o.value = ResourceManager.getString("save_options_neighborhood"));
        break;
        case "city":
        a  &&  a.selectedText.current  &&  a.selectedText.current.classList.add("dark-color"), this.districts = i.districtMap[t.id], r  &&  r.setDefaultValue(ResourceManager.getString("save_options_district")), o  &&  (o.value = ResourceManager.getString("save_options_neighborhood"));
        break;
        case "district":
        r  &&  r.selectedText.current  &&  r.selectedText.current.classList.add("dark-color"), o  &&  (o.value = ResourceManager.getString("save_options_neighborhood"))
    }
this.forceUpdate()
}
}, {

key: "_hasSpace",
value: function(e) {

    return /^\s+|\s+$/.test(e)
}
}, {

key: "onDesignNameChanged",
value: function() {

    var e = this.designName.current;
    if (this.firstInputDesignName = !1, e) {

        var t = this.computedNameLength(e.value),
        n = /^\s+|\s+$/.test(e.value);
        this.setState({

            currentDesignNameLength: t,
            checkDesignName: t < 61  &&  t > 2  &&  !n
        }), this.onTitleTipsChanged(t, n)
}
}
}, {

key: "onTitleTipsChanged",
value: function(e, t) {

    t ? this.setState({

        nameLengthMessage: ResourceManager.getString("save_title_error_space_tips")
    }) : e < 3 ? this.setState({

    nameLengthMessage: ResourceManager.getString("save_title_error_less_tips").replace("{
        min
    }", 3)
}) : e > 60 ? this.setState({

nameLengthMessage: ResourceManager.getString("save_title_error_more_tips").replace("{
    max
}", 60)
}) : this.setState({

nameLengthMessage: ResourceManager.getString("save_defaultTitle_tips").replace("{
    min
}", 3).replace("{
max
}", 60)
})
}
}, {

key: "handleFieldsChange",
value: function(e) {

    var t = this.computedNameLength(e.target.value),
    n = /^\s+|\s+$/.test(e.target.value);
    this.setState({

        currentDesignNameLength: t,
        checkDesignName: this.firstInputDesignName  ||  t < 61  &&  t > 2  &&  !n
    }), !this.firstInputDesignName  &&  this.onTitleTipsChanged(t, n)
}
}, {

key: "getItemByValue",
value: function(e, t) {

    var n, a = this.addressData;

    function r(t) {

        return t.id  ! ==   e  &&  t.name  ! ==   e  ||  (n = t), n
    }
switch (t) {

    case "province":
    a.provinces.some(r);
    break;
    case "city":
    Object.keys(a.cityMap).some((function(e) {

        return a.cityMap[e].some(r)
    }));
break;
case "district":
Object.keys(a.districtMap).some((function(e) {

    return a.districtMap[e].some(r)
}));
break;
case "style":
this.styles.forEach((function(t) {

    t.code  ! ==   e  &&  t.name  ! ==   e  ||  (n = t)
}))
}
return n
}
}, {

key: "setValueFromApi",
value: function(e) {

    var t = this.bedroomnum.current,
    n = this.livingroom.current,
    a = this.bathroom.current,
    o = this.neighborhoodfield.current;
    if (!g.HSCore.Util.Object.isEmpty(e)) {

        var i, s, l, u, c = "",
        d = e.address,
        p = e.basicAttributes;
        "string"  ==  typeof e.province ? i = this.getItemByValue(e.province, "province") : (i = ResourceManager.getString("save_options_province"), d.provinceId  &&  (i = {

            id: d.provinceId,
            name: d.provinceName
        })), "string"  ==  typeof e.city ? s = this.getItemByValue(e.city, "city") : (s = ResourceManager.getString("save_options_city"), d.cityId  &&  (s = {

        id: d.cityId,
        name: d.cityName
    })), "string"  ==  typeof e.district ? l = this.getItemByValue(e.district, "district") : (l = ResourceManager.getString("save_options_district"), d.districtId  &&  (l = {

    id: d.districtId,
    name: d.districtName
})), u = "string"  ==  typeof e.style ? this.getItemByValue(e.style, "style") : p.style  &&  p.style.code ? p.style : {

code: "emptyStyle",
name: ResourceManager.getString("model_roomtype_OtherRoom")
}, "string"  ==  typeof d.neighbor  &&  ""  ! ==   d.neighbor ? (c = d.neighbor, o  &&  (o.value = c)) : e.neighbor  &&  "object"   == =  (0, r.default)(e.neighbor)  &&  e.neighbor.name ? (c = e.neighbor.name, o  &&  (o.value = e.neighbor)) : c = ResourceManager.getString("save_options_neighborhood"), this.provincefield.current  &&  this.provincefield.current.setDefaultValue(i), this.cityfield.current  &&  this.cityfield.current.setDefaultValue(s), this.districtfield.current  &&  this.districtfield.current.setDefaultValue(l), this.style.current  &&  this.style.current.setDefaultValue(u), void 0  ! ==   p.bedroomNum  &&  ""  ! ==   p.bedroomNum  &&  t  &&  (t.value = p.bedroomNum), void 0  ! ==   p.livingroomNum  &&  ""  ! ==   p.livingroomNum  &&  n  &&  (n.value = p.livingroomNum), void 0  ! ==   p.bathroomNum  &&  ""  ! ==   p.bathroomNum  &&  a  &&  (a.value = p.bathroomNum)
}
}
}, {

key: "getFormData",
value: function() {

    var e, t, n, a, r = this.designName.current,
    o = this.bedroomnum.current,
    i = this.livingroom.current,
    s = this.bathroom.current,
    l = this.neighborhoodfield.current,
    u = this.style.current,
    d = "",
    p = "0";
    r  &&  (e = r.value);
    var f = this.provincefield.current  &&  this.provincefield.current.getCurrentItem()  ||  "",
    g = this.cityfield.current  &&  this.cityfield.current.getCurrentItem()  ||  "",
    h = this.districtfield.current  &&  this.districtfield.current.getCurrentItem()  ||  "";
    l  &&  (t = l.value), u  &&  (d = u.getCurrentItem()  ||  ""), o  &&  (n = o.value  ||  0), i  &&  (a = i.value  ||  0), s  &&  (p = s.value  ||  0);
    var v = this.state.documentStatus,
    m = {

        neighbor: t,
        provinceId: f  &&  f.id ? f.id : "",
        provinceName: f  &&  f.name ? f.name : "",
        cityId: g  &&  g.id ? g.id : "",
        cityName: g  &&  g.name ? g.name : "",
        districtId: h  &&  h.id ? h.id : "",
        districtName: h  &&  h.name ? h.name : ""
    },
y = {

    bedroomNum: n,
    livingroomNum: a,
    bathroomNum: p,
    style: d,
    area: c.default.getfloorplanarea(),
    grossFloorArea: c.default.getFloorplanGrossFloorArea(),
    grossInternalArea: c.default.getFloorplanGrossInternalArea()
},
S = {
};
return this.acsassetid  &&  (S.acs_asset_id = this.acsassetid), S.is_beishu = "", {

    designName: e,
    documentStatus: v,
    attributes: S,
    address: m,
    basicAttributes: y
}
}
}, {

key: "disableLocation",
value: function() {

    var e = this.provincefield.current,
    t = this.cityfield.current,
    n = this.districtfield.current,
    a = this.neighborhoodfield.current;
    e  &&  e.disabled(), t  &&  t.disabled(), n  &&  n.disabled(), a  &&  (a.disabled = !0)
}
}, {

key: "enabledForm",
value: function() {

    var e = this.provincefield.current,
    t = this.cityfield.current,
    n = this.districtfield.current,
    a = this.bedroomnum.current,
    r = this.livingroom.current,
    o = this.bathroom.current,
    i = this.neighborhoodfield.current,
    s = this.style.current;
    e  &&  e.enabled(), t  &&  t.enabled(), n  &&  n.enabled(), i  &&  (i.disabled = !1), s  &&  s.enabled(), a  &&  (a.disabled = !1), r  &&  (r.disabled = !1), o  &&  (o.disabled = !1)
}
}, {

key: "checkRequired",
value: function() {

    var e, t, n = this.designName.current,
    a = this.neighborhoodfield.current,
    r = this.bedroomnum.current,
    o = this.livingroom.current,
    i = this.bathroom.current,
    s = 0,
    l = 0,
    u = "0",
    c = !0,
    d = !0,
    f = !0;
    if (n  &&  (s = this.computedNameLength(n.value)), a  &&  (l = this.computedNameLength(a.value)), r  &&  (e = r.value), o  &&  (t = o.value), i  &&  (u = i.value), n  &&  (c = this._hasSpace(n.value)), this.firstInputDesignName = !1, f = s > 2  &&  s < 61, this.setState({

        checkDesignName: s > 2  &&  s < 61  &&  !c
    }), this.onTitleTipsChanged(s, c), a  &&  (d = this._hasSpace(a.value)), this.setState({

    checkAddress: l < 129  &&  !d
}), this.onAddressTipsChanged(l, d), (l > 128  ||  d)  &&  (f = !1), e) {

var g = p.default.findDOMNode(this.bedroomnum.current);
isNaN(parseInt(e)) ? (f = !1, g  &&  g.classList.add("error")) : g  &&  g.classList.remove("error")
}
if (t) {

    var h = p.default.findDOMNode(this.livingroom.current);
    isNaN(parseInt(t)) ? (f = !1, h  &&  h.classList.add("error")) : h  &&  h.classList.remove("error")
}
if (u) {

    var v = p.default.findDOMNode(this.bathroom.current);
    isNaN(parseInt(u)) ? (f = !1, v  &&  v.classList.add("error")) : v  &&  v.classList.remove("error")
}
return f
}
}, {

key: "saveDesignHandler",
value: function() {

    if (!this.checkRequired()) return !1;
    var e = this.getFormData();
    (this.props.onSave(e), HSApp.PartnerConfig.ENABLE_FIRST_SAVE_SURVEY)  &&  (window.localStorage  &&  (window.localStorage.getItem("firstSaveSuccessfullyTime")  ||  window.open(HSApp.PartnerConfig.FIRST_SAVE_SUCCESSFULLY_SURVEY, "_blank", "noopener=yes, noreferrer=yes")));
    if (HSApp.PartnerConfig.ENABLE_BRAND_FILTER_SURVEY  &&  window.localStorage) {

        var t = window.localStorage,
        n = t.getItem("firstClickBrandFilterTime"),
        a = 864e5;
        if (n) {

            var r = new Date(n);
            new Date(Date.now()).getTime() - a < r.getTime()  &&  (window.open(HSApp.PartnerConfig.BRAND_FILTER_SURVEY, "_blank", "noopener=yes, noreferrer=yes"), t.setItem("firstClickBrandFilterTime", new Date(new Date(n).getTime() - a).toISOString()))
        }
}
}
}, {

key: "domNode",
value: function() {

    return p.default.findDOMNode(this)
}
}, {

key: "onChangeRadioPrivacy",
value: function(e) {

    this.setState({

        documentStatus: e
    })
}
}, {

key: "render",
value: function() {

    var e = this;
    if (!this.props.dropdown) return !1;
    var t = this.props.dropdown({

        refname: this.provincefield,
        data: this.provinces,
        title: ResourceManager.getString("save_options_province"),
        name: "province",
        classname: "province",
        onchanged: this.onItemClicked
    }),
n = this.props.dropdown({

    refname: this.cityfield,
    data: this.cities,
    title: ResourceManager.getString("save_options_city"),
    name: "city",
    classname: "city",
    onchanged: this.onItemClicked
}),
a = this.props.dropdown({

    refname: this.districtfield,
    data: this.districts,
    title: ResourceManager.getString("save_options_district"),
    name: "district",
    classname: "district",
    onchanged: this.onItemClicked
}),
r = this.props.dropdown({

    refname: this.style,
    data: this.styles,
    title: ResourceManager.getString("save_genre_placeholder"),
    name: "style",
    classname: "style",
    onchanged: function() {
    }
}),
o = HSApp.UI.LoadingWidget.getReactElement({

    panelclass: "panelcenter",
    covercolor: "rgba(255, 255, 255, 0.4)"
}),
i = adskUser.getBenefitMeta("whiteLabel", "shareViewerUrl"),
s = "ea"   == =  HSApp.Config.VERSION  ||  (null  ==  i ? void 0 : i.defaultPublic);
this.state.isLoading  ||  (o = "");
var l = g.HSCore.Doc.DocumentStatus,
u = {

    buttonArr: [{

            isChecked: this.state.documentStatus   == =  l.Public,
            txt: ResourceManager.getString("privacy_public") + ("fp"   == =  HSApp.Config.TENANT ? "[Beta]" : "")
        }, {

        isChecked: this.state.documentStatus   == =  l.Private,
        txt: ResourceManager.getString("privacy_private")
    }],
onCheck: function(t) {

    var n = [l.Public, l.Private];
    e.onChangeRadioPrivacy(n[t])
}
};
return d.default.createElement("div", {

    className: "designform"
}, o, d.default.createElement("div", {

className: "mainfields"
}, d.default.createElement("div", {

className: "form-title form-row"
}, d.default.createElement("label", {

className: "form-label"
}, d.default.createElement("span", {

className: "label-required"
}, "*"), ResourceManager.getString("save_defaultTitle")), d.default.createElement("div", {

className: "form-row-content "
}, d.default.createElement("input", {

onBlur: this.onDesignNameChanged,
onChange: this.handleFieldsChange,
placeholder: ResourceManager.getString("save_defaultTitle_placeholder"),
className: this.state.checkDesignName ? "form-title-input" : "form-title-input error",
type: "text",
ref: this.designName,
name: "designName",
defaultValue: this.props.designName,
autoComplete: "off"
}), d.default.createElement("div", {

ref: this.designNameHints,
className: this.state.checkDesignName ? "design-name-length" : "design-name-length error-hints"
}, d.default.createElement("span", null, this.state.nameLengthMessage), d.default.createElement("span", null, this.state.currentDesignNameLength, "/60")))), !s  &&  d.default.createElement("div", {

className: "form-privacy form-row"
}, d.default.createElement("label", {

className: "form-label"
}, ResourceManager.getString("setting_privacy")), d.default.createElement("div", {

className: "form-row-content"
}, d.default.createElement(h.default, {

data: u
}))), d.default.createElement("div", {

className: "form-genre form-row"
}, d.default.createElement("label", {

className: "form-label"
}, ResourceManager.getString("save_genre")), d.default.createElement("div", {

className: "form-row-content"
}, r)), d.default.createElement("div", {

className: "form-house-template form-row"
}, d.default.createElement("label", {

className: "form-label"
}, ResourceManager.getString("toolbar_toggleHouseTemplate")), d.default.createElement("div", {

className: "form-row-content"
}, d.default.createElement("span", {

className: "bedroom"
}, d.default.createElement("input", {

className: "microfield",
type: "text",
maxLength: 1,
ref: this.bedroomnum
}), d.default.createElement("label", {

className: "defaulttext"
}, ResourceManager.getString("save_options_bedroom"))), d.default.createElement("span", {

className: "livingroom"
}, d.default.createElement("input", {

className: "microfield",
type: "text",
maxLength: 1,
ref: this.livingroom
}), d.default.createElement("label", {

className: "defaulttext"
}, ResourceManager.getString("save_options_livingroom"))), d.default.createElement("span", {

className: "bathroom"
}, d.default.createElement("input", {

className: "microfield",
type: "text",
maxLength: 1,
ref: this.bathroom
}), d.default.createElement("label", {

className: "defaulttext"
}, ResourceManager.getString("save_options_bathroom"))))), d.default.createElement("div", {

className: "form-address form-row"
}, d.default.createElement("label", {

className: "form-label"
}, ResourceManager.getString("save_address")), d.default.createElement("div", {

className: "form-row-content"
}, "ezhome"   == =  HSApp.Config.TENANT  &&  d.default.createElement("div", {

className: "form-address-firstline"
}, d.default.createElement("span", {

className: "provinceselect"
}, t), d.default.createElement("span", {

className: "cityselect"
}, n), d.default.createElement("span", {

className: "districtselect"
}, a)), d.default.createElement("div", {

className: "neighborhood"
}, d.default.createElement("input", {

onBlur: this.onAddressChanged,
onChange: this.handleAddressFieldsChange,
placeholder: ResourceManager.getString("save_options_neighborhood"),
className: this.state.checkAddress ? "form-title-input" : "form-title-input error",
type: "text",
ref: this.neighborhoodfield,
autoComplete: "off"
}), d.default.createElement("div", {

ref: this.neighborhoodHints,
className: this.state.checkAddress ? "form-address-length" : "form-address-length error-hints"
}, d.default.createElement("span", null, this.state.addressLengthMessage), d.default.createElement("span", null, this.state.currentAddressLength, "/128")))))), d.default.createElement("div", {

className: "actionbuttons"
}, d.default.createElement("div", {

onClick: this.props.onCancel,
ref: "cancelbutton",
className: "cancel-design"
}, ResourceManager.getString("cancel")), d.default.createElement("div", {

onClick: this.saveDesignHandler,
ref: "savebutton",
className: "save-design"
}, ResourceManager.getString("save_save"))))
}
}])
}(d.default.Component)
}
