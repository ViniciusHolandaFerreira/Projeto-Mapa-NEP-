
var map
function initMap(){   
    var mapOpt = {
        center: {lat: -3.71839, lng: -38.5434},   
        disableDefaultUI: true,                    
        zoom: 10, 
        // https://mapstyle.withgoogle.com/ -> estilo google maps                                
        styles: [
                {
                    "elementType": "geometry",
                    "stylers": [
                    {
                        "color": "#1d2c4d"
                    }
                    ]
                },
                {
                    "elementType": "labels.text.fill",
                    "stylers": [
                    {
                        "color": "#8ec3b9"
                    }
                    ]
                },
                {
                    "elementType": "labels.text.stroke",
                    "stylers": [
                    {
                        "color": "#1a3646"
                    }
                    ]
                },
                {
                    "featureType": "administrative",
                    "elementType": "geometry",
                    "stylers": [
                    {
                        "visibility": "off"
                    }
                    ]
                },
                {
                    "featureType": "administrative.country",
                    "elementType": "geometry.stroke",
                    "stylers": [
                    {
                        "color": "#4b6878"
                    }
                    ]
                },
                {
                    "featureType": "administrative.land_parcel",
                    "elementType": "labels.text.fill",
                    "stylers": [
                    {
                        "color": "#64779e"
                    }
                    ]
                },
                {
                    "featureType": "administrative.province",
                    "elementType": "geometry.stroke",
                    "stylers": [
                    {
                        "color": "#4b6878"
                    }
                    ]
                },
                {
                    "featureType": "landscape.man_made",
                    "elementType": "geometry.stroke",
                    "stylers": [
                    {
                        "color": "#334e87"
                    }
                    ]
                },
                {
                    "featureType": "landscape.natural",
                    "elementType": "geometry",
                    "stylers": [
                    {
                        "color": "#023e58"
                    }
                    ]
                },
                {
                    "featureType": "poi",
                    "stylers": [
                    {
                        "visibility": "off"
                    }
                    ]
                },
                {
                    "featureType": "poi",
                    "elementType": "geometry",
                    "stylers": [
                    {
                        "color": "#283d6a"
                    }
                    ]
                },
                {
                    "featureType": "poi",
                    "elementType": "labels.text.fill",
                    "stylers": [
                    {
                        "color": "#6f9ba5"
                    }
                    ]
                },
                {
                    "featureType": "poi",
                    "elementType": "labels.text.stroke",
                    "stylers": [
                    {
                        "color": "#1d2c4d"
                    }
                    ]
                },
                {
                    "featureType": "poi.park",
                    "elementType": "geometry.fill",
                    "stylers": [
                    {
                        "color": "#023e58"
                    }
                    ]
                },
                {
                    "featureType": "poi.park",
                    "elementType": "labels.text.fill",
                    "stylers": [
                    {
                        "color": "#3C7680"
                    }
                    ]
                },
                {
                    "featureType": "road",
                    "elementType": "geometry",
                    "stylers": [
                    {
                        "color": "#304a7d"
                    }
                    ]
                },
                {
                    "featureType": "road",
                    "elementType": "labels.icon",
                    "stylers": [
                    {
                        "visibility": "off"
                    }
                    ]
                },
                {
                    "featureType": "road",
                    "elementType": "labels.text.fill",
                    "stylers": [
                    {
                        "color": "#98a5be"
                    }
                    ]
                },
                {
                    "featureType": "road",
                    "elementType": "labels.text.stroke",
                    "stylers": [
                    {
                        "color": "#1d2c4d"
                    }
                    ]
                },
                {
                    "featureType": "road.highway",
                    "elementType": "geometry",
                    "stylers": [
                    {
                        "color": "#2c6675"
                    }
                    ]
                },
                {
                    "featureType": "road.highway",
                    "elementType": "geometry.stroke",
                    "stylers": [
                    {
                        "color": "#255763"
                    }
                    ]
                },
                {
                    "featureType": "road.highway",
                    "elementType": "labels.text.fill",
                    "stylers": [
                    {
                        "color": "#b0d5ce"
                    }
                    ]
                },
                {
                    "featureType": "road.highway",
                    "elementType": "labels.text.stroke",
                    "stylers": [
                    {
                        "color": "#023e58"
                    }
                    ]
                },
                {
                    "featureType": "transit",
                    "stylers": [
                    {
                        "visibility": "off"
                    }
                    ]
                },
                {
                    "featureType": "transit",
                    "elementType": "labels.text.fill",
                    "stylers": [
                    {
                        "color": "#98a5be"
                    }
                    ]
                },
                {
                    "featureType": "transit",
                    "elementType": "labels.text.stroke",
                    "stylers": [
                    {
                        "color": "#1d2c4d"
                    }
                    ]
                },
                {
                    "featureType": "transit.line",
                    "elementType": "geometry.fill",
                    "stylers": [
                    {
                        "color": "#283d6a"
                    }
                    ]
                },
                {
                    "featureType": "transit.station",
                    "elementType": "geometry",
                    "stylers": [
                    {
                        "color": "#3a4762"
                    }
                    ]
                },
                {
                    "featureType": "water",
                    "elementType": "geometry",
                    "stylers": [
                    {
                        "color": "#0e1626"
                    }
                    ]
                },
                {
                    "featureType": "water",
                    "elementType": "labels.text.fill",
                    "stylers": [
                    {
                        "color": "#4e6d70"
                    }
                    ]
                }
            ],                                                     
    }
    map = new google.maps.Map(document.getElementById("map"), mapOpt)
    let btn = document.getElementById("btn");

    // ### PONTO VIA BOTÃO ###
    btn.addEventListener("click", () => {
        // leitura de dados
        let lat = parseFloat(document.getElementById("lat").value) 
        let log = parseFloat(document.getElementById("log").value)   
        let name = document.getElementById("name").value             
        let desc = document.getElementById("desc").value             
        let type = document.getElementById("type").value   
        let icon = ""         

        switch(type){ 
            case "padrao": icon = "https://maps.google.com/mapfiles/ms/icons/red-dot.png"; break;
            case "ensino": icon = "https://maps.google.com/mapfiles/ms/icons/blue-dot.png"; break; 
            case "turismo": icon = "https://maps.google.com/mapfiles/ms/icons/green-dot.png"; break;
            case "outros": icon = "https://maps.google.com/mapfiles/ms/icons/orange-dot.png"; break;
        }

        let point = new google.maps.Marker({        // =CRIAÇÃO DO PONTO=   
            position: { lat: lat, lng: log },       // latitude | longitude
            animation: google.maps.Animation.DROP,  // animação do ponto
            draggable: true,                        // movimentação ponto
            title: name,                            // título do ponto
            icon: icon,                             // icone do ponto
            label: name,                            // nome sob o ponto
            map: map,                               // add point sob mapa
        });

        let infoWindow = new google.maps.InfoWindow({   // =CRIAÇÃO DA JANELAINFO=
            content: `<p>${desc}</p>`,                  // conteúdo info da janela
            //position: { lat: lat, lng: log },         // localização da janela
            //maxWidth: 100,                            // tamanho máx da janela
        })

        // ao clicar no point - infowindow open
        point.addListener("click", ()=>{
            infoWindow.open(map, point)
        })

        // rifhtclick - deleta o ponto criado
        point.addListener("rightclick", ()=>{
            point.setMap(null)
        })

        document.getElementById("lat").value = "";
        document.getElementById("log").value = "";
        document.getElementById("name").value = "";
        document.getElementById("desc").value = "";
        document.getElementById("type").value = "padrao";  
    });

    // ### PONTO DIRETAMENTE NO MAPA ###
    map.addListener("dblclick", (el)=>{
        var clickPosition = el.latLng                 // latitude | longitude do ponto clicado
        let name = prompt("Nome do ponto:")           // Entrada de dados - nome do ponto
        let desc = prompt("Descrição do ponto:")      // Entrada de dados - desc do ponto
        let point = new google.maps.Marker({          // =CRIAÇÃO DO PONTO= 
            position: clickPosition,                  // latitude | longitude
            animation: google.maps.Animation.DROP,    // animação do ponto
            draggable: true,                          // movimentação ponto            
            label: name,                              // nome do ponto
            icon: "https://maps.google.com/mapfiles/ms/icons/red-dot.png", // icone
            map: map,                                 //  // add point sob mapa
        })

        let infoWindow = new google.maps.InfoWindow({  // =CRIAÇÃO DA JANELAINFO=
            content: `<p>${desc}</p>`,                 // conteúdo info da janela
        })

        // ao clicar no point - infowindow open
        point.addListener("click", ()=>{
            infoWindow.open(map, point)
        })

        // rifhtclick - deleta o ponto criado
        point.addListener("rightclick", ()=>{
            point.setMap(null)
        })
    })
}



