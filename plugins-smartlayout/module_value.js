/**
 * Module: module_value
 * Original ID: value
 */

function() {

    this.signalHook.listen(this._app.signalDocumentClosing, this.onDocumentClosing).listen(this._app.appSettings.signalValueChanged, this.onAppSettingsValueChanged),
    this._app.cmdManager.register(HSFPConstants.CommandType.SelectSingleRoom, p.CmdSelectSingleRoom)
}
