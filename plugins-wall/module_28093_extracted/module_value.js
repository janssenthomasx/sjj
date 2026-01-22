/**
 * Module: module_value
 * Original ID: value
 */

function(e, t) {

    var n = this;
    D.UI.init({

        context: e,
        signalImportSucceeded: this.signalImportSucceeded
    }),
D.UI.selectionMgr = e.app.floorplan.selectionManager,
this.welcomePlugin = t[HSFPConstants.PluginType.Welcome],
P.HSApp.Util.Url.getQueryStrings().assetId ? this._signalHook.listen(e.app.signalDocumentOpened, (function() {

    e.app.designMetadata.get("designId")  &&  n.autoImportImageToFP()
})) : this.autoImportImageToFP()
}
