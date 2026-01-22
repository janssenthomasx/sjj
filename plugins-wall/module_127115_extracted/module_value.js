/**
 * Module: module_value
 * Original ID: value
 */

function(e) {

    var t = this;
    if (this.registerCommands(), this.registerRequests(), this.WALL_MIN_THICKNESS = .06, this.WALL_MAX_THICKNESS = .5, this.perfectWallThicknessList = [.1, .12, .2, .24], this.potentialOpeningMinWidth = .4, this.averageWallLength = 2, this.maxColineWallGap = 10, this.WallColineType = {

        Both: 0,
        First: 1,
        Second: 2
    }, this.originalLineGroups = [], this.originalHorizontalLines = [], this.originalVerticalLines = [], this.horizontalLines = [], this.verticalLines = [], this.wallCrossSectionLines = [], this.horizontalLineInfos = [], this.verticalLineInfos = [], this.openingLineInfos = [], this.extendWallLineInfos = [], this.wallCenterLineInfos = [], this.wallBuilder = new u.default, this.openingBuilder = new d.default, this.structure = new p.default, this.debug = !1, !this.cadSettingDialog) {

    var n = document.querySelector("#plugin-container"),
    i = document.createElement("div");
    i.className = "cad-setting-dialog";
    var o = n.appendChild(i);
    this.cadSettingDialog = ReactDOM.render(React.createElement(m.default, {

        onCommit: (0, l.default)(a.default.mark((function n() {

            var i;
            return a.default.wrap((function(n) {

                for (;;) switch (n.prev = n.next) {

                    case 0:
                    if (null   == =  (i = t.cadSettingDialog)  ||  void 0   == =  i  ||  i.hide(), !e) {

                        n.next = 2;
                        break
                    }
                return n.next = 1, e();
                case 1:
                if (n.sent.continue) {

                    n.next = 2;
                    break
                }
            return t._updatePluginStatus("cancelBuildFloorplan"), n.abrupt("return");
            case 2:
            return n.next = 3, t.autoBuildWall();
            case 3:
            t._updatePluginStatus("buildFloorplan");
            case 4:
            case "end":
            return n.stop()
        }
}), n)
}))),
onCommitUnderlayImg: (0, l.default)(a.default.mark((function n() {

    var i;
    return a.default.wrap((function(n) {

        for (;;) switch (n.prev = n.next) {

            case 0:
            if (t._updatePluginStatus("cancelBuildFloorplan"), null   == =  (i = t.cadSettingDialog)  ||  void 0   == =  i  ||  i.hide(), !e) {

                n.next = 2;
                break
            }
        return n.next = 1, e();
        case 1:
        if (n.sent.continue) {

            n.next = 2;
            break
        }
    return n.abrupt("return");
    case 2:
    t.drawUnderlayImg();
    case 3:
    case "end":
    return n.stop()
}
}), n)
}))),
onClose: function() {

    t._updatePluginStatus("cancelBuildFloorplan")
}
}), o)
}
}
