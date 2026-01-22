/**
 * Module: module_value
 * Original ID: value
 */

function() {

    this.activeDimIndex = (this.activeDimIndex + 1) % 2,
    this.linearDimensions[this.activeDimIndex].updateState(u.HSApp.View.T3d.GizmoInputStateEnum.focus, focus)
}
