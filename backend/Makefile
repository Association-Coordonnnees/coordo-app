.PHONY: build catalog # Force the commands to be exectued even if the target files exist


catalog:
	# Carto-Campement
	uv run coordo add file data/carto-campement/campements.zip --package catalog/carto-campement --geom camp_locat
	uv run coordo add file data/carto-campement/carto-campement_rapports.xlsx --package catalog/carto-campement
	uv run python scripts/normalize_carto_campement_fields.py --package catalog/carto-campement
	
	uv run coordo add foreignkey campements rapports_passage lat lat lon lon --package catalog/carto-campement


recatalog:
	rm -rf catalog/
	make catalog

test:
	python manage.py test