LAYER_INVENTAIRE_FOR ='inventaire_for'
LAYER_INVENTAIRE_BIO ='inventaire_bio'
LAYER_ENQUETE ='enquete'

ALL4TREES_LAYERS = [LAYER_INVENTAIRE_FOR, LAYER_INVENTAIRE_BIO, LAYER_ENQUETE]

LABEL_RESOURCE_BY_LAYER = {
    LAYER_INVENTAIRE_FOR: "for_label",
    LAYER_INVENTAIRE_BIO: "bio_label",
    LAYER_ENQUETE: "hh_label"
}

MAP = "map"
FILTERS = "filters"
CALCULATION_FILTERS = "calculation_filters"

CACHE_KEY_BY_VIEW = {
    MAP: "map_style_{user_id}",
    FILTERS: "filters_{user_id}",
    CALCULATION_FILTERS: "calculation_filters_{user_id}",
}

STYLE_PATH = "style"

MONTH_TIMEOUT = 60 * 60 * 24 * 30