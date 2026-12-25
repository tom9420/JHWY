# Chapter map export

Source: official YanYu_LanJing_1.125.73676.apk index; HTTP Range reads only. No client execution.

Exports are in demo/assets/jianghu/{nyz,ly,lxz,nyz_dilao,nyz_hole_1,nyz_hole_2,nyz_hole2_1}/map.json. maps.json indexes all seven maps, raw map config, NPC placements with original NPC master configuration, event objects, static jump exits and location descriptions.

Dimensions: nyz 55x42; ly 40x45; lxz 48x40; nyz_dilao 5x6; nyz_hole_1 30x30; nyz_hole_2 10x10; nyz_hole2_1 18x30. Tiles 128x64.

Map decoding: DADDY marker + XXTEA JiangHuTmx, little-endian size suffix. Image decoding: JPGPNG marker + HelloImage repeating XOR. zlib layer data decoded before exporting.

39 distinct atlas sources, all PIL verified. All tile layers checked against width*height. JSON label encoding checked. No existing wangyou files changed.

NPC/event cell conversion matches the existing renderer: floor((object.x-height/2)/64), floor((object.y-height/2)/64). Raw objects remain available for exact inspection.

Script-driven transitions must be implemented from story data: nyz_hole_2 has event nyz_Hole2_Jump, not a fixed jump. nyz_dilao return is (2,5) to nyz(35,5), its entrance is story-driven. Exits to unexported towns/submaps remain evidence records and should not silently fall back to another map.

Reproduction scripts: work/chapter-fetch-maps.py; work/chapter-export-maps.py. Rebuilt tables: chapter-48024c04.json (map config), chapter-40329fdc.json (locations), chapter-npc-master.json (NPC master, excel-19a69087). NPC placements separately in chapter-map-npcs.json.
