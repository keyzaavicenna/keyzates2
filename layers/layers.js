var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_KotaSukabumi_1 = new ol.format.GeoJSON();
var features_KotaSukabumi_1 = format_KotaSukabumi_1.readFeatures(json_KotaSukabumi_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KotaSukabumi_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KotaSukabumi_1.addFeatures(features_KotaSukabumi_1);
var lyr_KotaSukabumi_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KotaSukabumi_1, 
                style: style_KotaSukabumi_1,
                popuplayertitle: 'Kota Sukabumi',
                interactive: true,
                title: '<img src="styles/legend/KotaSukabumi_1.png" /> Kota Sukabumi'
            });
var format_Permukiman_2 = new ol.format.GeoJSON();
var features_Permukiman_2 = format_Permukiman_2.readFeatures(json_Permukiman_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Permukiman_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Permukiman_2.addFeatures(features_Permukiman_2);
var lyr_Permukiman_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Permukiman_2, 
                style: style_Permukiman_2,
                popuplayertitle: 'Permukiman',
                interactive: true,
                title: '<img src="styles/legend/Permukiman_2.png" /> Permukiman'
            });
var format_JaringanJalan_3 = new ol.format.GeoJSON();
var features_JaringanJalan_3 = format_JaringanJalan_3.readFeatures(json_JaringanJalan_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JaringanJalan_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JaringanJalan_3.addFeatures(features_JaringanJalan_3);
var lyr_JaringanJalan_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JaringanJalan_3, 
                style: style_JaringanJalan_3,
                popuplayertitle: 'Jaringan Jalan',
                interactive: true,
                title: '<img src="styles/legend/JaringanJalan_3.png" /> Jaringan Jalan'
            });
var format_Bangunan_4 = new ol.format.GeoJSON();
var features_Bangunan_4 = format_Bangunan_4.readFeatures(json_Bangunan_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Bangunan_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Bangunan_4.addFeatures(features_Bangunan_4);
var lyr_Bangunan_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Bangunan_4, 
                style: style_Bangunan_4,
                popuplayertitle: 'Bangunan',
                interactive: true,
                title: '<img src="styles/legend/Bangunan_4.png" /> Bangunan'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_KotaSukabumi_1.setVisible(true);lyr_Permukiman_2.setVisible(true);lyr_JaringanJalan_3.setVisible(true);lyr_Bangunan_4.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_KotaSukabumi_1,lyr_Permukiman_2,lyr_JaringanJalan_3,lyr_Bangunan_4];
lyr_KotaSukabumi_1.set('fieldAliases', {'KAB_KOTA': 'KAB_KOTA', 'Kelas': 'Kelas', });
lyr_Permukiman_2.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_JaringanJalan_3.set('fieldAliases', {'NAMRJL': 'NAMRJL', 'KONRJL': 'KONRJL', 'MATRJL': 'MATRJL', 'FGSRJL': 'FGSRJL', 'UTKRJL': 'UTKRJL', 'TOLRJL': 'TOLRJL', 'WLYRJL': 'WLYRJL', 'AUTRJL': 'AUTRJL', 'KLSRJL': 'KLSRJL', 'SPCRJL': 'SPCRJL', 'JPARJL': 'JPARJL', 'ARHRJL': 'ARHRJL', 'STARJL': 'STARJL', 'KLLRJL': 'KLLRJL', 'MEDRJL': 'MEDRJL', 'LOCRJL': 'LOCRJL', 'JARRJL': 'JARRJL', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'SHAPE_Leng': 'SHAPE_Leng', });
lyr_Bangunan_4.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', });
lyr_KotaSukabumi_1.set('fieldImages', {'KAB_KOTA': 'TextEdit', 'Kelas': 'TextEdit', });
lyr_Permukiman_2.set('fieldImages', {'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_JaringanJalan_3.set('fieldImages', {'NAMRJL': 'TextEdit', 'KONRJL': 'TextEdit', 'MATRJL': 'TextEdit', 'FGSRJL': 'TextEdit', 'UTKRJL': 'TextEdit', 'TOLRJL': 'TextEdit', 'WLYRJL': 'TextEdit', 'AUTRJL': 'TextEdit', 'KLSRJL': 'TextEdit', 'SPCRJL': 'TextEdit', 'JPARJL': 'TextEdit', 'ARHRJL': 'TextEdit', 'STARJL': 'TextEdit', 'KLLRJL': 'TextEdit', 'MEDRJL': 'TextEdit', 'LOCRJL': 'TextEdit', 'JARRJL': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'SHAPE_Leng': 'TextEdit', });
lyr_Bangunan_4.set('fieldImages', {'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', });
lyr_KotaSukabumi_1.set('fieldLabels', {'KAB_KOTA': 'inline label - visible with data', 'Kelas': 'inline label - visible with data', });
lyr_Permukiman_2.set('fieldLabels', {'NAMOBJ': 'inline label - visible with data', 'FCODE': 'inline label - visible with data', 'REMARK': 'inline label - visible with data', 'SRS_ID': 'inline label - visible with data', 'LCODE': 'inline label - visible with data', 'METADATA': 'inline label - visible with data', 'SHAPE_Leng': 'inline label - visible with data', 'SHAPE_Area': 'inline label - visible with data', });
lyr_JaringanJalan_3.set('fieldLabels', {'NAMRJL': 'inline label - visible with data', 'KONRJL': 'inline label - visible with data', 'MATRJL': 'inline label - visible with data', 'FGSRJL': 'inline label - visible with data', 'UTKRJL': 'inline label - visible with data', 'TOLRJL': 'no label', 'WLYRJL': 'no label', 'AUTRJL': 'no label', 'KLSRJL': 'no label', 'SPCRJL': 'no label', 'JPARJL': 'no label', 'ARHRJL': 'no label', 'STARJL': 'no label', 'KLLRJL': 'no label', 'MEDRJL': 'no label', 'LOCRJL': 'no label', 'JARRJL': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'SHAPE_Leng': 'no label', });
lyr_Bangunan_4.set('fieldLabels', {'NAMOBJ': 'inline label - visible with data', 'FCODE': 'inline label - visible with data', 'REMARK': 'inline label - visible with data', 'SRS_ID': 'no label', 'LCODE': 'inline label - visible with data', 'METADATA': 'inline label - visible with data', });
lyr_Bangunan_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});