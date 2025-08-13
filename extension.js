// The module 'vscode' contains the VS Code extensibility API
const vscode = require("vscode");

/**
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {
  // The commandId parameter must match the command field in package.json
  let disposable = vscode.commands.registerCommand(
    "quick-wrapper.quickWrap",
    function () {
      // Get the active text editor and check if there is a selection
      const editor = vscode.window.activeTextEditor;
      if (editor && !editor.selection.isEmpty) {
        // This is the key part: we execute the built-in VS Code command
        // for wrapping with an Emmet abbreviation.
        vscode.commands.executeCommand(
          "editor.emmet.action.wrapWithAbbreviation"
        );
      } else {
        // Show a message if there's no editor or no selection
        vscode.window.showInformationMessage(
          "Please select some code to wrap."
        );
      }
    }
  );

  context.subscriptions.push(disposable);
}

// This method is called when your extension is deactivated
function deactivate() {}

module.exports = {
  activate,
  deactivate,
};
