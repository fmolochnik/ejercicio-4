sap.ui.define(
    ["sap/ui/core/Fragment"],
    function(Fragment) {
        "use_strict";

        return {
            onInit() {
                // alert('extension');
            },
            onOpenButton() {
                if (this._oTestFragment) return this._oTestFragment.open();
                Fragment.load({
                    id: this.getView().getId(),
                    name: "orders.ext.fragments.Test",
                    controller: this,
                }).then(
                    function (oUploadFragment) {
                        this._oTestFragment = oUploadFragment;
                        this.getView().addDependent(this._oTestFragment);
                        this._oTestFragment.open();
                    }.bind(this)
                );
            },
            onExit() {
                this._oTestFragment.close();
            }
        }

    }
);