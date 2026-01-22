/**
 * Module: module_tip
 * Original ID: tip
 */

function() {

    return {

        target: "#renderImageLite .render-image-lite-main",
        targetDiff: {

            left: 0,
            right: -2,
            top: 0,
            bottom: 0
        },
    targetEnableClick: !0,
    listenTargetChange: !0,
    type: "tooltip",
    tooltipPlacement: "bottom",
    tooltipInfo: {

        title: ResourceManager.getString("plugin_guide_step_18_text")
    }
}
}
