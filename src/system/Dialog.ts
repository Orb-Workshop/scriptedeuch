import {
    Instance as CSS,
} from "cs_script/point_script";
import type { PointTemplate } from "cs_script/point_script";
import { System, Default } from "../base";

export default class DialogSystem extends System {
    private dialog_listing: Array<Dialog> = [];

    constructor(_opts: any = {}) {
        super();
    }

    override OnActivate() {
        CSS.Msg("Dialog System Activated!");
    }

    public CreateDialog(opts: any = {}): Dialog {
        const dialog = new Dialog(opts);
        this.dialog_listing.push(dialog);
        return dialog;
    }

    override Think() {
        this.dialog_listing.forEach(dialog => dialog.think());
    }
}

type TextFieldOptions = {template?: PointTemplate}

class Dialog {
    public fields: Array<DialogField> = [];
    public cleanup: boolean = false;

    constructor(_opts: any = {}) {
    }

    public AddTextField(msg: string, opts: TextFieldOptions = {}) {
        opts.template = opts.template ?? Default.DialogTemplate();
        this.fields.push(new Text(msg, opts))
    }

    public AddClickableTextField(_msg: string, _callback: any, opts: TextFieldOptions = {}) {
        opts.template = opts.template ?? Default.DialogTemplate();
    }

    public think() {
        this.fields.forEach(field => field.think());
    }

    // Show the dialog.
    public Show() {

    }

    // Cleanup the dialog.
    public Dispose() {
        this.cleanup = true;
    }
}

class DialogField {
    think() {

    }
}

class Text extends DialogField {
    constructor(_msg: string, _opts: TextFieldOptions = {}) {
        super();
    }
}

export class ClickableText extends DialogField {
    constructor(_msg: string, _opts: TextFieldOptions = {}) {
        super();
    }
}
