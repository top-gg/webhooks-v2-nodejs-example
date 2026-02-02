function printHeader(port) {
  console.log(`
\x1b[31m&&&&&&&&& &&&&&&&&&&&&&&&&&&&&    \x1b[37mTop.gg Webhooks V2 Example
\x1b[31m&&&&&&&&& &&&&&&&&&&&&&&&&&&&&    \x1b[90m------------------------------------   
\x1b[31m#&&&&&&&& &&&&&&&&&&&&&&&&&&#         
\x1b[31m '#&&&&&& &&&&&&&&&&&&&&&&'       \x1b[90mURL:        \x1b[37mhttp://localhost:${port}/webhook
\x1b[31m          &&&&&&&&&&              \x1b[33m▲ Use a public URL using HTTPS.
\x1b[31m          &&&&&&&&&&               
\x1b[31m          &&&&&&&&&'              \x1b[90mNeed help?  \x1b[37mhttps://top.gg/discord
\x1b[31m          &&&&&&#'                \x1b[90mDocs:       \x1b[37mhttps://docs.top.gg/docs
  `)  
}

module.exports = printHeader;