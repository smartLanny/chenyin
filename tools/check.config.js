module.exports = {
  saveKey: 'chenyin.save.v2',
  maxDocsMB: 10,
  // 每个目录里允许出现的文件。截图要加新的，就在 media 这一行登记
  allow: {
    docs: /^docs\/(index\.html|[\w-]+\.js|(style|fonts|rush|replay|drill|journal|atlas|photo|touch)\.css|LICENSES\.txt|\.nojekyll)$/,
    media: /^media\/(screens|screens-wide)\.jpg$/,
    sfx: /^sfx\/[a-z_]+_\d+\.m4a$/,
    test: /^test\/(saves\/)?[\w.-]+\.(js|json)$/,
    tools: /^tools\/([\w.-]+\.(js|py|txt)|people\/([\w.-]+\.py|README\.md))$/,
  },
};
