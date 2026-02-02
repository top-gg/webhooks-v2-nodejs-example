function prettyRequest(title, type, data) {
  const grey = '\x1b[90m';
  const reset = '\x1b[0m';

  console.log({
    title,
    type,
    data
  })

  const jsonLines = JSON.stringify(data, null, 2).split('\n');
  
  const content = [
    `\x1b[90mType: ${reset}${type}${reset}`,
    `\x1b[90mData: ${reset}`,
    ...jsonLines
  ];

  const rawJsonLines = JSON.stringify(data, null, 2).split('\n');
  const rawLines = [`Type: ${type}`, `Data: `, ...rawJsonLines];
  
  const screenWidth = Math.min(process.stdout.columns || 80, 80);

  const minWidth = screenWidth - 4;
  const longestLine = Math.max(...rawLines.map(l => l.length));
  const boxWidth = Math.max(minWidth, longestLine);
  
  const dashCount = boxWidth - (title.length + 1); // +1 for the space after ID
  const topBorder = `${grey}╭─ ${reset}${title}${grey} ${'─'.repeat(dashCount)}╮${reset}`;

  const bottomBorder = `${grey}╰${'─'.repeat(boxWidth + 2)}╯${reset}`;

  const middleRows = content.map((line, index) => {
    const rawLineLength = rawLines[index].length;
    const padding = ' '.repeat(boxWidth - rawLineLength);
    return `${grey}│${reset} ${line}${padding} ${grey}│${reset}`;
  }).join('\n');

  console.log(`\n${topBorder}\n${middleRows}\n${bottomBorder}`);
}

module.exports = prettyRequest;