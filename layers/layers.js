var wms_layers = [];


        var lyr_PetaDasar_0 = new ol.layer.Tile({
            'title': 'Peta Dasar',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_BatasAdministrasiKecamatan_1 = new ol.format.GeoJSON();
var features_BatasAdministrasiKecamatan_1 = format_BatasAdministrasiKecamatan_1.readFeatures(json_BatasAdministrasiKecamatan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasAdministrasiKecamatan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasAdministrasiKecamatan_1.addFeatures(features_BatasAdministrasiKecamatan_1);
var lyr_BatasAdministrasiKecamatan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasAdministrasiKecamatan_1, 
                style: style_BatasAdministrasiKecamatan_1,
                popuplayertitle: 'Batas Administrasi Kecamatan',
                interactive: true,
                title: '<img src="styles/legend/BatasAdministrasiKecamatan_1.png" /> Batas Administrasi Kecamatan'
            });
var format_JalurTransjakarta_2 = new ol.format.GeoJSON();
var features_JalurTransjakarta_2 = format_JalurTransjakarta_2.readFeatures(json_JalurTransjakarta_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalurTransjakarta_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalurTransjakarta_2.addFeatures(features_JalurTransjakarta_2);
var lyr_JalurTransjakarta_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalurTransjakarta_2, 
                style: style_JalurTransjakarta_2,
                popuplayertitle: 'Jalur Transjakarta',
                interactive: true,
                title: '<img src="styles/legend/JalurTransjakarta_2.png" /> Jalur Transjakarta'
            });
var format_HalteTransjakarta_3 = new ol.format.GeoJSON();
var features_HalteTransjakarta_3 = format_HalteTransjakarta_3.readFeatures(json_HalteTransjakarta_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_HalteTransjakarta_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HalteTransjakarta_3.addFeatures(features_HalteTransjakarta_3);
var lyr_HalteTransjakarta_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HalteTransjakarta_3, 
                style: style_HalteTransjakarta_3,
                popuplayertitle: 'Halte Transjakarta',
                interactive: true,
                title: '<img src="styles/legend/HalteTransjakarta_3.png" /> Halte Transjakarta'
            });

lyr_PetaDasar_0.setVisible(true);lyr_BatasAdministrasiKecamatan_1.setVisible(true);lyr_JalurTransjakarta_2.setVisible(true);lyr_HalteTransjakarta_3.setVisible(true);
var layersList = [lyr_PetaDasar_0,lyr_BatasAdministrasiKecamatan_1,lyr_JalurTransjakarta_2,lyr_HalteTransjakarta_3];
lyr_BatasAdministrasiKecamatan_1.set('fieldAliases', {'objectid': 'objectid', 'no_kab': 'no_kab', 'no_kec': 'no_kec', 'kecamatan': 'kecamatan', 'wilayah': 'wilayah', 'SHAPE__Len': 'SHAPE__Len', 'SHAPE__Are': 'SHAPE__Are', });
lyr_JalurTransjakarta_2.set('fieldAliases', {'fid': 'fid', 'id': 'Id', 'route': 'ROUTE', 'corridor': 'CORRIDOR', 'length': 'LENGTH', 'SHAPE__Length': 'SHAPE__Length', });
lyr_HalteTransjakarta_3.set('fieldAliases', {'fid': 'fid', 'nama': 'NAMA', 'jenis': 'JENIS', 'kelurahan': 'KELURAHAN', 'kecamatan': 'KECAMATAN', 'kota_admin': 'KOTA_ADMIN', 'alamat': 'ALAMAT', 'nama_pengi': 'NAMA_PENGI', 'tanggal_in': 'TANGGAL_IN', 'koridor': 'KORIDOR', });
lyr_BatasAdministrasiKecamatan_1.set('fieldImages', {'objectid': 'Range', 'no_kab': 'TextEdit', 'no_kec': 'TextEdit', 'kecamatan': 'TextEdit', 'wilayah': 'TextEdit', 'SHAPE__Len': 'TextEdit', 'SHAPE__Are': 'TextEdit', });
lyr_JalurTransjakarta_2.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'route': 'TextEdit', 'corridor': 'TextEdit', 'length': 'TextEdit', 'SHAPE__Length': 'TextEdit', });
lyr_HalteTransjakarta_3.set('fieldImages', {'fid': 'TextEdit', 'nama': 'TextEdit', 'jenis': 'TextEdit', 'kelurahan': 'TextEdit', 'kecamatan': 'TextEdit', 'kota_admin': 'TextEdit', 'alamat': 'TextEdit', 'nama_pengi': 'TextEdit', 'tanggal_in': 'DateTime', 'koridor': 'TextEdit', });
lyr_BatasAdministrasiKecamatan_1.set('fieldLabels', {'objectid': 'no label', 'no_kab': 'no label', 'no_kec': 'no label', 'kecamatan': 'no label', 'wilayah': 'no label', 'SHAPE__Len': 'no label', 'SHAPE__Are': 'no label', });
lyr_JalurTransjakarta_2.set('fieldLabels', {'fid': 'inline label - visible with data', 'id': 'inline label - visible with data', 'route': 'inline label - visible with data', 'corridor': 'inline label - visible with data', 'length': 'inline label - visible with data', 'SHAPE__Length': 'inline label - visible with data', });
lyr_HalteTransjakarta_3.set('fieldLabels', {'fid': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'jenis': 'inline label - visible with data', 'kelurahan': 'inline label - visible with data', 'kecamatan': 'inline label - visible with data', 'kota_admin': 'inline label - visible with data', 'alamat': 'inline label - visible with data', 'nama_pengi': 'inline label - visible with data', 'tanggal_in': 'inline label - visible with data', 'koridor': 'inline label - visible with data', });
lyr_HalteTransjakarta_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});