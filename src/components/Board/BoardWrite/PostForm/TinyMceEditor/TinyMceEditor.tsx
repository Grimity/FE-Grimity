import "tinymce/tinymce";
import "tinymce/models/dom/model";
import "tinymce/themes/silver";
import "tinymce/icons/default";
import "tinymce/skins/ui/oxide/skin";
import "tinymce/skins/content/default/content";
import "tinymce/skins/ui/oxide/content";
import "tinymce/plugins/autolink";

import { Editor, type IAllProps } from "@tinymce/tinymce-react";

export default function TinyMceEditor(props: IAllProps) {
  return <Editor licenseKey="gpl" {...props} />;
}
