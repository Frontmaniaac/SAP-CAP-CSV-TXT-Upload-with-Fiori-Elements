using HousePlantsHandler as service from '../../srv/hp-srv';
annotate service.HousePlants with @(
    UI.FieldGroup #GeneratedGroup : {
        $Type : 'UI.FieldGroupType',
        Data : [
            {
                $Type : 'UI.DataField',
                Label : 'name',
                Value : name,
            },
            {
                $Type : 'UI.DataField',
                Label : 'species',
                Value : species,
            },
            {
                $Type : 'UI.DataField',
                Label : 'lightRequirement',
                Value : lightRequirement,
            },
            {
                $Type : 'UI.DataField',
                Label : 'wateringInterval',
                Value : wateringInterval,
            },
            {
                $Type : 'UI.DataField',
                Label : 'difficulty',
                Value : difficulty,
            },
        ],
    },
    UI.Facets : [
        {
            $Type : 'UI.ReferenceFacet',
            ID : 'GeneratedFacet1',
            Label : 'General Information',
            Target : '@UI.FieldGroup#GeneratedGroup',
        },
    ],
    UI.LineItem : [
        {
            $Type : 'UI.DataField',
            Label : 'name',
            Value : name,
        },
        {
            $Type : 'UI.DataField',
            Label : 'species',
            Value : species,
        },
        {
            $Type : 'UI.DataField',
            Label : 'lightRequirement',
            Value : lightRequirement,
        },
        {
            $Type : 'UI.DataField',
            Label : 'wateringInterval',
            Value : wateringInterval,
        },
        {
            $Type : 'UI.DataField',
            Label : 'difficulty',
            Value : difficulty,
        },
    ],
);

