function walk(node) {
  let child, next;

  switch (node.nodeType) {
    case 1: // Element
    case 9: // Document
    case 11: // Document fragment
      child = node.firstChild;
      while (child) {
        next = child.nextSibling;
        walk(child);
        child = next;
      }
      break;

    case 3:
      handleText(node);
      break;
  }
}

function handleText(textNode) {
  let text = textNode.nodeValue;

  for (const [original, replacement] of Object.entries(replacements)) {
    const regex = new RegExp(original, "gi");
    text = text.replace(regex, replacement);
  }

  textNode.nodeValue = text;
}

walk(document.body);
