ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3857").setExtent([-35594.217728, 628547.601119, -35369.079274, 628710.174274]);
var wms_layers = [];


        var lyr_GoogleSatelliteHybrid_0 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });

        var lyr_OpenStreetMap_1 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Plandata_2 = new ol.format.GeoJSON();
var features_Plandata_2 = format_Plandata_2.readFeatures(json_Plandata_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Plandata_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Plandata_2.addFeatures(features_Plandata_2);
var lyr_Plandata_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Plandata_2, 
                style: style_Plandata_2,
                popuplayertitle: 'Plan data',
                interactive: true,
                title: '<img src="styles/legend/Plandata_2.png" /> Plan data'
            });
var format_BOUNDARY_3 = new ol.format.GeoJSON();
var features_BOUNDARY_3 = format_BOUNDARY_3.readFeatures(json_BOUNDARY_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BOUNDARY_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BOUNDARY_3.addFeatures(features_BOUNDARY_3);
var lyr_BOUNDARY_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BOUNDARY_3, 
                style: style_BOUNDARY_3,
                popuplayertitle: 'BOUNDARY',
                interactive: true,
                title: '<img src="styles/legend/BOUNDARY_3.png" /> BOUNDARY'
            });
var format_BEACON_4 = new ol.format.GeoJSON();
var features_BEACON_4 = format_BEACON_4.readFeatures(json_BEACON_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BEACON_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BEACON_4.addFeatures(features_BEACON_4);
var lyr_BEACON_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BEACON_4, 
                style: style_BEACON_4,
                popuplayertitle: 'BEACON',
                interactive: true,
                title: '<img src="styles/legend/BEACON_4.png" /> BEACON'
            });

lyr_GoogleSatelliteHybrid_0.setVisible(true);lyr_OpenStreetMap_1.setVisible(true);lyr_Plandata_2.setVisible(true);lyr_BOUNDARY_3.setVisible(true);lyr_BEACON_4.setVisible(true);
var layersList = [lyr_GoogleSatelliteHybrid_0,lyr_OpenStreetMap_1,lyr_Plandata_2,lyr_BOUNDARY_3,lyr_BEACON_4];
lyr_Plandata_2.set('fieldAliases', {'NAME': 'NAME', 'LOCALITY': 'LOCALITY', 'DISTRICT': 'DISTRICT', 'REGION': 'REGION', 'ACRE': 'ACRE', 'HECTARES': 'HECTARES', 'GHPOSTCODE': 'GHPOSTCODE', 'DIRECTION': 'DIRECTION', });
lyr_BOUNDARY_3.set('fieldAliases', {'id': 'id', });
lyr_BEACON_4.set('fieldAliases', {'X': 'X', 'Y': 'Y', });
lyr_Plandata_2.set('fieldImages', {'NAME': '', 'LOCALITY': '', 'DISTRICT': '', 'REGION': '', 'ACRE': '', 'HECTARES': '', 'GHPOSTCODE': '', 'DIRECTION': '', });
lyr_BOUNDARY_3.set('fieldImages', {'id': 'TextEdit', });
lyr_BEACON_4.set('fieldImages', {'X': 'TextEdit', 'Y': 'TextEdit', });
lyr_Plandata_2.set('fieldLabels', {'NAME': 'header label - visible with data', 'LOCALITY': 'header label - visible with data', 'DISTRICT': 'header label - visible with data', 'REGION': 'header label - visible with data', 'ACRE': 'header label - visible with data', 'HECTARES': 'header label - visible with data', 'GHPOSTCODE': 'header label - visible with data', 'DIRECTION': 'header label - visible with data', });
lyr_BOUNDARY_3.set('fieldLabels', {'id': 'no label', });
lyr_BEACON_4.set('fieldLabels', {'X': 'header label - visible with data', 'Y': 'header label - visible with data', });
lyr_BEACON_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});