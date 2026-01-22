/**
 * Module: module_get
 * Original ID: get
 */

function() {

    var e = {
    };
return e[HSFPConstants.CommandType.InsertLayer] = this._onInsertLayer.bind(this),
e[HSFPConstants.CommandType.AddNewLayer] = this._onAddNewLayer.bind(this),
e[HSFPConstants.CommandType.DeleteLayer] = this._onDeleteLayer.bind(this),
e[HSFPConstants.CommandType.ChangeLayerVisibility3d] = this._onChangeLayerVisibility3d.bind(this),
e[HSFPConstants.CommandType.ActiveLayer] = this.onActivateLayer.bind(this),
e[HSFPConstants.CommandType.RenameLayer] = this._onLayerNameChange.bind(this),
e[HSFPConstants.CommandType.ResetLayerIndex] = this._onLayerIndexReset.bind(this),
e.ToggleCeiling = this._onToggleCeiling.bind(this),
e
}
