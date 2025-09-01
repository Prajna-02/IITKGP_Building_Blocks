ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4326").setExtent([87.311076, 22.319283, 87.316758, 22.321884]);
var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_IIT_KGP_Buildings_1 = new ol.format.GeoJSON();
var features_IIT_KGP_Buildings_1 = format_IIT_KGP_Buildings_1.readFeatures(json_IIT_KGP_Buildings_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_IIT_KGP_Buildings_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IIT_KGP_Buildings_1.addFeatures(features_IIT_KGP_Buildings_1);
var lyr_IIT_KGP_Buildings_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IIT_KGP_Buildings_1, 
                style: style_IIT_KGP_Buildings_1,
                popuplayertitle: 'IIT_KGP_Buildings',
                interactive: true,
                title: '<img src="styles/legend/IIT_KGP_Buildings_1.png" /> IIT_KGP_Buildings'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_IIT_KGP_Buildings_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_IIT_KGP_Buildings_1];
lyr_IIT_KGP_Buildings_1.set('fieldAliases', {'id': 'id', 'Name': 'Name', });
lyr_IIT_KGP_Buildings_1.set('fieldImages', {'id': '', 'Name': '', });
lyr_IIT_KGP_Buildings_1.set('fieldLabels', {'id': 'inline label - always visible', 'Name': 'inline label - always visible', });
lyr_IIT_KGP_Buildings_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});