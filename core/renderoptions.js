/**
 * Module: RenderOptions
 * Original ID: 71344
 * Exports: RenderOptions
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RenderOptions = void 0;
const i = o(94135),
n = new Set(Object.values(HSConstants.Render.TEMPERATURE_NAME));
class r {

    constructor() {

        this._templateRenderBinding = HSConstants.Render.TemplateRenderBinding.Common,
        this._templateName = "",
        this._templateIntelligent = !0,
        this._templateEnabled = !0,
        this._templateIsNight = !1,
        this._currentGroup = void 0,
        this._seniorParams = void 0,
        this._domeLightData = new i.DomeLightOption
    }
setCurrentTemplate(e, t, o, i = HSConstants.Render.TemplateRenderBinding.Common) {

    n.has(e)  &&  (this._templateName = e, this._templateRenderBinding = i, this._templateIntelligent = t, this._templateIsNight = o)
}
get currentTemplate() {

    return {

        name: this._templateName,
        intelligent: this._templateIntelligent,
        isNight: this._templateIsNight,
        renderBindingType: this._templateRenderBinding
    }
}
get templateRenderBindingType() {

    return this._templateRenderBinding
}
setTemplateCache(e) {

    this.clearTemplateCache(),
    this._templateCache = e
}
get currentTemplateCache() {

    return this._templateCache
}
clearTemplateCache() {

    var e;
    null   == =  (e = this._templateCache)  ||  void 0   == =  e  ||  e.removeAllMembers(),
    this._templateCache = void 0
}
setDomeLight(e, t, o, i) {

    this._domeLightData.brightness = e,
    this._domeLightData.reflection = t,
    this._domeLightData.toneIndex = o,
    this._domeLightData.toneTemperature = i  ||  6500
}
get domeLightData() {

    return this._domeLightData
}
resetDomeLight() {

    this._domeLightData.reset()
}
setCurrentGroup(e) {

    this._currentGroup = e
}
get currentGroup() {

    if (!this._templateEnabled) return this._currentGroup
}
get temperature() {

    if (this._templateEnabled) {

        const e = HSConstants.Render.RenderTemplate[this._templateName];
        return e ? e.value : void 0
    }
if (this._currentGroup) return -1
}
disableTemplate() {

    this._templateEnabled = !1
}
enableTemplate() {

    this._templateEnabled = !0
}
get isTemplateEnabled() {

    return this._templateEnabled
}
get templateIsNight() {

    return this._templateIsNight
}
setSeniorParams(e) {

    this._seniorParams = e
}
get seniorParams() {

    return this._seniorParams
}
reset() {

    this._templateName = r.AlternateTemplateName,
    this._templateIntelligent = !0,
    this._templateEnabled = !0,
    this._templateIsNight = !1,
    this._currentGroup = void 0,
    this._seniorParams = void 0,
    this._domeLightData = new i.DomeLightOption,
    this.clearTemplateCache()
}
verify(e) {

    return !!this.isTemplateEnabled  ||  !(!this.currentGroup  ||  !e.hasOwnProperty(this.currentGroup))
}
dump() {

    return {

        currentTemplate: {

            name: this._templateName,
            intelligent: this._templateIntelligent,
            enable: this._templateEnabled,
            isNight: this._templateIsNight,
            renderBindingType: this._templateRenderBinding
        },
    currentGroup: this._currentGroup,
    domeLight: this._domeLightData.get(),
    seniorParams: this._seniorParams
}
}
load(e) {

    e.currentTemplate  &&  (this._templateName = e.currentTemplate.name  ||  r.AlternateTemplateName, this._templateIntelligent = void 0   == =  e.currentTemplate.intelligent  ||  !!e.currentTemplate.intelligent, this._templateEnabled = void 0   == =  e.currentTemplate.enable  ||  !!e.currentTemplate.enable, this._templateIsNight = void 0  ! ==   e.currentTemplate.isNight  &&  !!e.currentTemplate.isNight, void 0  ! ==   e.currentTemplate.renderBindingType  &&  (this._templateRenderBinding = e.currentTemplate.renderBindingType)),
    e.currentGroup  &&  (this._currentGroup = e.currentGroup),
    e.domeLight  &&  this._domeLightData.set(e.domeLight.brightness, e.domeLight.reflection, e.domeLight.toneIndex, e.domeLight.toneTemperature),
    e.seniorParams  &&  (this._seniorParams = e.seniorParams)
}
}
t.RenderOptions = r,
r.AlternateTemplateName = HSConstants.Render.TEMPERATURE_NAME.REALISTIC
}
