using cuid from '@sap/cds/common';

namespace hp;

entity HousePlants : cuid {
    name             : String(100);
    species          : String(100);
    lightRequirement : String(50);
    wateringInterval : Integer;
    difficulty       : String(20);
}

entity Files : cuid {
    fileName    : String(260);
    fileType    : String      @Core.IsMediaType;
    fileContent : LargeBinary @Core.MediaType                  : fileType
                              @Core.ContentDisposition.Filename: fileName
                              @Core.AcceptableMediaTypes       : [
        'text/plain',
        'text/csv'
    ]
}
