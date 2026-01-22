/**
 * Module: module_value
 * Original ID: value
 */

function(e) {

    this._app = e.app,
    this.dependencies = e.dependencies,
    this.showGuideValue = !1,
    this.currentStepNum = 1,
    this.currentStepOptions = {
    },
this.currentStepOptionsNum = 0,
this.setTimeoutHandle = null,
this.maskCenterDom = null,
this.hasUsedUserGuide = !0,
this.preIndex = 0,
this.userGuideTimer = void 0,
this.isStarted = !1,
this.disabled = !1,
this.newUserDesignId = "",
this.setNeedToCloseTimer(!1),
this.handleRenderGuideWidget = this.handleRenderGuideWidget.bind(this),
this.removeEventListenerForRenderPanelMouseWheel.bind(this),
this.addEventListenerForRenderPanelMouseWheel.bind(this),
this.startComp = f.default,
this.endComp = g.default,
this.stepsTitle = this._getDefaultStepsTitle(),
this.getGuideABTest()
}
